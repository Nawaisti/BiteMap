<?php

namespace App\Http\Controllers\Api;

use App\Enums\ReservationStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\CancelReservationRequest;
use App\Http\Requests\LookupReservationsRequest;
use App\Http\Requests\StoreReservationRequest;
use App\Models\Reservation;
use App\Models\Restaurant;
use DomainException;
use Illuminate\Database\QueryException;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class ReservationController extends Controller
{
    /**
     * POST /api/reservations
     * Creates a new pending guest reservation and returns a one-time plaintext access_token.
     */
    public function store(StoreReservationRequest $request): JsonResponse
    {
        $validated = $request->validatedPayload();
        $resolvedRestaurant = $request->resolvedRestaurant();

        if ($resolvedRestaurant === null) {
            return response()->json([
                'status' => 'error',
                'source' => 'BiteMap Laravel REST API v1',
                'code' => 'RESTAURANT_NOT_FOUND',
                'message' => 'The selected restaurant does not exist.',
                'timestamp' => gmdate('c'),
            ], 422);
        }

        $idempotencyKey = isset($validated['idempotency_key']) && is_string($validated['idempotency_key'])
            ? trim($validated['idempotency_key'])
            : '';

        try {
            return DB::transaction(function () use ($request, $validated, $resolvedRestaurant, $idempotencyKey): JsonResponse {
                $restaurant = Restaurant::whereKey($resolvedRestaurant->id)->lockForUpdate()->first();
                if ($restaurant === null) {
                    return response()->json([
                        'status' => 'error',
                        'source' => 'BiteMap Laravel REST API v1',
                        'code' => 'RESTAURANT_NOT_FOUND',
                        'message' => 'The selected restaurant does not exist.',
                        'timestamp' => gmdate('c'),
                        'errors' => [
                            'restaurant_id' => ['The selected restaurant does not exist.'],
                        ],
                    ], 422);
                }

                // 1. Scoped idempotency replay check MUST precede new-booking availability revalidation
                // so retries succeed even after the reservation time passes or reservations are disabled.
                if ($idempotencyKey !== '') {
                    $existing = Reservation::where('restaurant_id', $restaurant->id)
                        ->where('idempotency_key', $idempotencyKey)
                        ->with('restaurant')
                        ->lockForUpdate()
                        ->first();

                    if ($existing !== null) {
                        return $this->buildIdempotentReplayResponse($request, $existing, $restaurant->id, $validated);
                    }
                }

                // 2. Final transaction-time availability check using locked Restaurant row and fresh Asia/Jakarta clock
                if (! $restaurant->reservation_enabled) {
                    $disabledMessage = "Online reservations are currently unavailable for {$restaurant->name}.";

                    return response()->json([
                        'status' => 'error',
                        'source' => 'BiteMap Laravel REST API v1',
                        'code' => 'RESERVATIONS_DISABLED',
                        'message' => $disabledMessage,
                        'timestamp' => gmdate('c'),
                        'errors' => [
                            'restaurant_id' => [$disabledMessage],
                        ],
                    ], 422);
                }

                $freshAvailability = $restaurant->acceptsReservationAt(
                    (string) $validated['date'],
                    (string) $validated['time'],
                    Carbon::now('Asia/Jakarta')->toDateTimeImmutable()
                );

                if (! $freshAvailability['accepted']) {
                    $targetField = $freshAvailability['field'] ?? 'time';
                    $availabilityMessage = $freshAvailability['message']
                        ?? 'The requested reservation date and time cannot be accepted.';

                    return response()->json([
                        'status' => 'error',
                        'source' => 'BiteMap Laravel REST API v1',
                        'code' => $freshAvailability['code'] ?? 'UNAVAILABLE_SLOT',
                        'message' => $availabilityMessage,
                        'timestamp' => gmdate('c'),
                        'errors' => [
                            $targetField => [$availabilityMessage],
                        ],
                    ], 422);
                }

                // 3. When no idempotency_key is provided, block duplicate active reservations for identical slot + guest
                if ($idempotencyKey === '') {
                    $duplicateActive = Reservation::query()
                        ->where('restaurant_id', $restaurant->id)
                        ->whereDate('reservation_date', (string) $validated['date'])
                        ->where('reservation_time', (string) $validated['time'])
                        ->where('party_size_code', (string) $validated['guests'])
                        ->where('guest_name', (string) $validated['name'])
                        ->where('guest_phone', $validated['phone'] ?? null)
                        ->whereIn('status', [
                            ReservationStatus::Pending->value,
                            ReservationStatus::Confirmed->value,
                        ])
                        ->lockForUpdate()
                        ->first();

                    if ($duplicateActive !== null) {
                        return response()->json([
                            'status' => 'error',
                            'source' => 'BiteMap Laravel REST API v1',
                            'code' => 'DUPLICATE_ACTIVE_RESERVATION',
                            'message' => 'An active reservation with identical details already exists for this time slot.',
                            'timestamp' => gmdate('c'),
                        ], 409);
                    }
                }

                try {
                    $created = Reservation::createPendingForGuest($restaurant, $validated);
                } catch (UniqueConstraintViolationException|QueryException $innerException) {
                    if (self::isScopedIdempotencyUniqueViolation($innerException, $idempotencyKey)) {
                        $existingInTx = Reservation::where('restaurant_id', $restaurant->id)
                            ->where('idempotency_key', $idempotencyKey)
                            ->with('restaurant')
                            ->lockForUpdate()
                            ->first();

                        if ($existingInTx !== null) {
                            return $this->buildIdempotentReplayResponse(
                                $request,
                                $existingInTx,
                                $restaurant->id,
                                $validated
                            );
                        }
                    }

                    throw $innerException;
                }

                return response()->json([
                    'status' => 'success',
                    'source' => 'BiteMap Laravel REST API v1',
                    'message' => 'Reservation request submitted and awaiting restaurant confirmation.',
                    'timestamp' => gmdate('c'),
                    'data' => $created['reservation']->toPublicApiArray($created['access_token']),
                ], 201);
            });
        } catch (UniqueConstraintViolationException|QueryException $e) {
            if (self::isScopedIdempotencyUniqueViolation($e, $idempotencyKey)) {
                $existingAfterRace = Reservation::where('restaurant_id', $resolvedRestaurant->id)
                    ->where('idempotency_key', $idempotencyKey)
                    ->with('restaurant')
                    ->first();

                if ($existingAfterRace !== null) {
                    return $this->buildIdempotentReplayResponse(
                        $request,
                        $existingAfterRace,
                        $resolvedRestaurant->id,
                        $validated
                    );
                }
            }

            throw $e;
        }
    }

    /**
     * Determines whether a database exception specifically represents a unique-constraint
     * conflict on the composite (restaurant_id, idempotency_key) index.
     * Unrelated database failures (e.g. booking_code unique conflicts, NOT NULL, FK, or syntax errors)
     * return false so they are not masked as idempotency responses.
     */
    private static function isScopedIdempotencyUniqueViolation(QueryException $e, string $idempotencyKey): bool
    {
        if ($idempotencyKey === '') {
            return false;
        }

        $driverMessage = (string) ($e->errorInfo[2] ?? ($e->getPrevious()?->getMessage() ?? strtok($e->getMessage(), '(')));
        if ($driverMessage === '') {
            return false;
        }

        $isUniqueConflict = $e instanceof UniqueConstraintViolationException
            || stripos($driverMessage, 'unique') !== false
            || stripos($driverMessage, 'duplicate entry') !== false;

        if (! $isUniqueConflict) {
            return false;
        }

        return stripos($driverMessage, 'reservations_rest_idempotency_unique') !== false
            || (stripos($driverMessage, 'restaurant_id') !== false && stripos($driverMessage, 'idempotency_key') !== false)
            || stripos($driverMessage, 'reservations.idempotency_key') !== false;
    }

    /**
     * Builds a deterministic idempotent replay or payload-mismatch response for an existing reservation.
     *
     * @param  array<string, mixed>  $validated
     */
    private function buildIdempotentReplayResponse(
        Request $request,
        Reservation $existing,
        int $restaurantId,
        array $validated
    ): JsonResponse {
        if (! $existing->matchesIdempotentPayload($restaurantId, $validated)) {
            return response()->json([
                'status' => 'error',
                'source' => 'BiteMap Laravel REST API v1',
                'code' => 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH',
                'message' => 'The provided idempotency_key has already been used with different reservation parameters.',
                'timestamp' => gmdate('c'),
            ], 409);
        }

        $headerToken = $request->header('X-Reservation-Token');
        if ($existing->verifyAccessToken($headerToken)) {
            return response()->json([
                'status' => 'success',
                'source' => 'BiteMap Laravel REST API v1',
                'message' => 'Idempotent reservation replay matched existing booking.',
                'idempotent_replay' => true,
                'timestamp' => gmdate('c'),
                'data' => $existing->toPublicApiArray(),
            ], 200);
        }

        return response()->json([
            'status' => 'error',
            'source' => 'BiteMap Laravel REST API v1',
            'code' => 'IDEMPOTENCY_KEY_REPLAYED',
            'message' => 'This reservation request was already processed. Because access tokens are stored only as one-way SHA-256 hashes, the one-time access token cannot be re-issued; submit a new request with a fresh idempotency_key if the original response was lost.',
            'booking_code' => $existing->booking_code,
            'timestamp' => gmdate('c'),
        ], 409);
    }

    /**
     * GET /api/reservations/{bookingCode}
     * Retrieves a single reservation when a valid X-Reservation-Token header is provided.
     */
    public function show(Request $request, string $bookingCode): JsonResponse
    {
        if (! self::isValidPublicBookingCode($bookingCode)) {
            return self::notFoundResponse();
        }

        $token = $request->header('X-Reservation-Token');
        $reservation = Reservation::where('booking_code', trim($bookingCode))
            ->with('restaurant')
            ->first();

        if ($reservation === null || ! $reservation->verifyAccessToken($token)) {
            return self::notFoundResponse();
        }

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Laravel REST API v1',
            'message' => 'Reservation retrieved successfully.',
            'timestamp' => gmdate('c'),
            'data' => $reservation->toPublicApiArray(),
        ], 200);
    }

    /**
     * POST /api/reservations/lookup
     * Batch-resolves only reservations whose booking_code + access_token pairs are verified.
     */
    public function lookup(LookupReservationsRequest $request): JsonResponse
    {
        /** @var list<array{booking_code: string, access_token: string}> $credentials */
        $credentials = $request->validated('credentials', []);

        $codes = [];
        foreach ($credentials as $pair) {
            $code = trim((string) ($pair['booking_code'] ?? ''));
            if (self::isValidPublicBookingCode($code)) {
                $codes[] = $code;
            }
        }

        $candidates = $codes !== []
            ? Reservation::whereIn('booking_code', array_values(array_unique($codes)))
                ->with('restaurant')
                ->get()
                ->keyBy('booking_code')
            : collect();

        $matched = [];
        $seen = [];

        foreach ($credentials as $pair) {
            $code = trim((string) ($pair['booking_code'] ?? ''));
            $token = (string) ($pair['access_token'] ?? '');

            if (isset($seen[$code]) || ! self::isValidPublicBookingCode($code)) {
                continue;
            }

            /** @var Reservation|null $reservation */
            $reservation = $candidates->get($code);
            if ($reservation !== null && $reservation->verifyAccessToken($token)) {
                $seen[$code] = true;
                $matched[] = $reservation->toPublicApiArray();
            }
        }

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Laravel REST API v1',
            'message' => 'Verified reservations retrieved.',
            'timestamp' => gmdate('c'),
            'count' => count($matched),
            'data' => $matched,
        ], 200);
    }

    /**
     * POST /api/reservations/{bookingCode}/cancel
     * Cancels an eligible pending reservation when authorized by X-Reservation-Token.
     */
    public function cancel(CancelReservationRequest $request, string $bookingCode): JsonResponse
    {
        if (! self::isValidPublicBookingCode($bookingCode)) {
            return self::notFoundResponse();
        }

        $token = $request->header('X-Reservation-Token');
        $reason = $request->validated('reason');

        return DB::transaction(function () use ($bookingCode, $token, $reason): JsonResponse {
            $reservation = Reservation::where('booking_code', trim($bookingCode))
                ->with('restaurant')
                ->lockForUpdate()
                ->first();

            if ($reservation === null || ! $reservation->verifyAccessToken($token)) {
                return self::notFoundResponse();
            }

            try {
                $reservation->cancelByGuest(is_string($reason) ? $reason : null);
            } catch (DomainException) {
                $currentStatus = $reservation->status instanceof ReservationStatus
                    ? $reservation->status->value
                    : (string) $reservation->status;

                return response()->json([
                    'status' => 'error',
                    'source' => 'BiteMap Laravel REST API v1',
                    'code' => 'INVALID_STATUS_TRANSITION',
                    'message' => "Reservation cannot be cancelled from its current '{$currentStatus}' status.",
                    'timestamp' => gmdate('c'),
                    'data' => $reservation->toPublicApiArray(),
                ], 409);
            }

            return response()->json([
                'status' => 'success',
                'source' => 'BiteMap Laravel REST API v1',
                'message' => 'Reservation cancelled successfully.',
                'timestamp' => gmdate('c'),
                'data' => $reservation->toPublicApiArray(),
            ], 200);
        });
    }

    /**
     * Rejects purely numeric IDs or malformed strings so database primary keys
     * can never be used as public lookup capabilities.
     */
    public static function isValidPublicBookingCode(string $bookingCode): bool
    {
        $clean = trim($bookingCode);
        if ($clean === '' || ctype_digit($clean)) {
            return false;
        }

        return (bool) preg_match('/^BM-\d{6}-[A-Z0-9]{6,8}$/', $clean);
    }

    /**
     * Uniform 404 response for nonexistent booking codes and missing/invalid tokens.
     */
    public static function notFoundResponse(): JsonResponse
    {
        return response()->json([
            'status' => 'error',
            'source' => 'BiteMap Laravel REST API v1',
            'code' => 'RESERVATION_NOT_FOUND',
            'message' => 'Reservation not found or access credentials are invalid.',
            'timestamp' => gmdate('c'),
        ], 404);
    }
}
