<?php

namespace App\Http\Controllers\Api;

use App\Enums\ReservationStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\AdminReservationIndexRequest;
use App\Http\Requests\UpdateReservationStatusRequest;
use App\Models\Reservation;
use App\Models\Restaurant;
use App\Models\User;
use DomainException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminReservationController extends Controller
{
    private const API_SOURCE = 'BiteMap Laravel REST API v1';

    /**
     * GET /api/admin/reservations
     * Returns database-backed operational reservations strictly scoped by authenticated role.
     */
    public function index(AdminReservationIndexRequest $request): JsonResponse
    {
        $this->authorize('viewAny', Reservation::class);

        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $baseQuery = Reservation::query()->forOperator($user);

        // Staff restaurant scope is derived strictly from the authenticated database user.
        // Client-supplied restaurant filters are honored only for Admin users.
        $selectedRestaurantSlug = null;
        $requestedRestaurantParam = $validated['restaurant'] ?? $validated['restaurant_id'] ?? null;
        if ($user->isAdmin() && is_string($requestedRestaurantParam) && $requestedRestaurantParam !== '') {
            $filterRestaurant = Restaurant::findByIdentifier($requestedRestaurantParam);
            if ($filterRestaurant === null) {
                $baseQuery->whereRaw('1 = 0');
                $selectedRestaurantSlug = $requestedRestaurantParam;
            } else {
                $baseQuery->where('restaurant_id', $filterRestaurant->id);
                $selectedRestaurantSlug = $filterRestaurant->slug;
            }
        }

        // Aggregate role/restaurant-scoped summary counts before status/date table filters
        $summaryRows = (clone $baseQuery)
            ->select('status', DB::raw('COUNT(*) as total_count'))
            ->groupBy('status')
            ->pluck('total_count', 'status');

        $summary = [
            'total' => 0,
            'pending' => 0,
            'confirmed' => 0,
            'completed' => 0,
            'rejected' => 0,
            'cancelled' => 0,
            'no_show' => 0,
        ];
        foreach ($summaryRows as $statusKey => $rawCount) {
            $count = (int) $rawCount;
            $key = $statusKey instanceof ReservationStatus ? $statusKey->value : (string) $statusKey;
            if (array_key_exists($key, $summary)) {
                $summary[$key] = $count;
            }
            $summary['total'] += $count;
        }

        $filteredQuery = clone $baseQuery;
        $statusFilter = $validated['status'] ?? null;
        if (is_string($statusFilter) && $statusFilter !== '') {
            $filteredQuery->where('status', $statusFilter);
        }

        $dateFilter = $validated['date'] ?? null;
        if (is_string($dateFilter) && $dateFilter !== '') {
            $filteredQuery->whereDate('reservation_date', $dateFilter);
        }

        $searchQuery = $validated['q'] ?? null;
        if (is_string($searchQuery) && $searchQuery !== '') {
            $escapedSearch = str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $searchQuery);
            $filteredQuery->where(function ($sub) use ($escapedSearch): void {
                $sub->where('booking_code', 'like', "%{$escapedSearch}%")
                    ->orWhere('guest_name', 'like', "%{$escapedSearch}%")
                    ->orWhere('guest_email', 'like', "%{$escapedSearch}%");
            });
        }

        $perPage = (int) ($validated['per_page'] ?? 20);
        $paginator = $filteredQuery
            ->with('restaurant')
            ->orderByDesc('reservation_date')
            ->orderBy('reservation_time')
            ->orderByDesc('id')
            ->paginate($perPage);

        $data = collect($paginator->items())
            ->map(static fn (Reservation $reservation): array => $reservation->toAdminApiArray())
            ->values();

        $assignedRestaurant = $user->restaurant_id !== null
            ? ($user->relationLoaded('restaurant') ? $user->restaurant : $user->restaurant()->first())
            : null;

        $availableRestaurants = $user->isAdmin()
            ? Restaurant::orderedForAtlas()->get(['id', 'slug', 'name'])->map(static fn (Restaurant $r): array => [
                'id' => $r->slug,
                'slug' => $r->slug,
                'name' => $r->name,
            ])->values()
            : ($assignedRestaurant !== null ? [[
                'id' => $assignedRestaurant->slug,
                'slug' => $assignedRestaurant->slug,
                'name' => $assignedRestaurant->name,
            ]] : []);

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'message' => 'Administrative reservations retrieved.',
            'timestamp' => gmdate('c'),
            'scope' => [
                'role' => $user->resolvedRole()->value,
                'restaurant_id' => $user->restaurant_id !== null ? (int) $user->restaurant_id : null,
                'restaurant_slug' => $assignedRestaurant?->slug,
                'restaurant_name' => $assignedRestaurant?->name,
            ],
            'filters' => [
                'status' => $statusFilter,
                'date' => $dateFilter,
                'restaurant' => $user->isAdmin() ? $selectedRestaurantSlug : $assignedRestaurant?->slug,
                'q' => $searchQuery,
            ],
            'summary' => $summary,
            'restaurants' => $availableRestaurants,
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
            ],
            'count' => $data->count(),
            'data' => $data,
        ], 200);
    }

    /**
     * GET /api/admin/reservations/{bookingCode}
     * Retrieves a single reservation for an authorized Staff/Admin operator.
     */
    public function show(Request $request, string $bookingCode): JsonResponse
    {
        $this->authorize('viewAny', Reservation::class);

        if (! ReservationController::isValidPublicBookingCode($bookingCode)) {
            return self::notFoundResponse();
        }

        $reservation = Reservation::where('booking_code', trim($bookingCode))
            ->with('restaurant')
            ->first();

        if ($reservation === null) {
            return self::notFoundResponse();
        }

        $this->authorize('view', $reservation);

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'message' => 'Administrative reservation retrieved.',
            'timestamp' => gmdate('c'),
            'data' => $reservation->toAdminApiArray(),
        ], 200);
    }

    /**
     * PATCH /api/admin/reservations/{bookingCode}/status
     * Performs an atomic, policy-checked lifecycle transition on a reservation.
     */
    public function updateStatus(UpdateReservationStatusRequest $request, string $bookingCode): JsonResponse
    {
        if (! ReservationController::isValidPublicBookingCode($bookingCode)) {
            return self::notFoundResponse();
        }

        $cleanCode = trim($bookingCode);
        /** @var User $actor */
        $actor = $request->user();
        $targetStatus = $request->targetStatus();
        $statusNote = $request->validated('status_note');
        $cancellationReason = $request->validated('cancellation_reason');

        return DB::transaction(function () use (
            $cleanCode,
            $actor,
            $targetStatus,
            $statusNote,
            $cancellationReason
        ): JsonResponse {
            $reservation = Reservation::where('booking_code', $cleanCode)
                ->with('restaurant')
                ->lockForUpdate()
                ->first();

            if ($reservation === null) {
                return self::notFoundResponse();
            }

            $this->authorize('updateStatus', $reservation);

            try {
                $reservation->applyOperatorTransition(
                    $targetStatus,
                    $actor,
                    is_string($statusNote) ? $statusNote : null,
                    is_string($cancellationReason) ? $cancellationReason : null
                );
            } catch (DomainException) {
                $currentStatus = $reservation->status instanceof ReservationStatus
                    ? $reservation->status->value
                    : (string) $reservation->status;

                return response()->json([
                    'status' => 'error',
                    'source' => self::API_SOURCE,
                    'code' => 'INVALID_STATUS_TRANSITION',
                    'message' => "Cannot transition reservation from '{$currentStatus}' to '{$targetStatus->value}'.",
                    'timestamp' => gmdate('c'),
                    'data' => $reservation->toAdminApiArray(),
                ], 409);
            }

            return response()->json([
                'status' => 'success',
                'source' => self::API_SOURCE,
                'message' => "Reservation status updated to {$targetStatus->label()}.",
                'timestamp' => gmdate('c'),
                'data' => $reservation->toAdminApiArray(),
            ], 200);
        });
    }

    private static function notFoundResponse(): JsonResponse
    {
        return response()->json([
            'status' => 'error',
            'source' => self::API_SOURCE,
            'code' => 'RESERVATION_NOT_FOUND',
            'message' => 'Reservation not found.',
            'timestamp' => gmdate('c'),
        ], 404);
    }
}
