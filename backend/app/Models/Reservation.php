<?php

namespace App\Models;

use App\Enums\ReservationStatus;
use DateTimeImmutable;
use DateTimeInterface;
use DateTimeZone;
use DomainException;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

class Reservation extends Model
{
    use HasFactory;

    public const ALLOWED_PARTY_SIZES = ['1', '2', '3', '4', '5', '6', '7+'];

    private const BOOKING_CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

    protected $table = 'reservations';

    /**
     * Explicitly safe guest-input fields allowed in mass assignment.
     * Sensitive lifecycle and security columns are strictly excluded.
     *
     * @var list<string>
     */
    protected $fillable = [
        'restaurant_id',
        'guest_name',
        'guest_phone',
        'guest_email',
        'reservation_date',
        'reservation_time',
        'party_size_code',
        'notes',
        'idempotency_key',
    ];

    /**
     * Never expose credential hashes in serialized arrays or JSON.
     *
     * @var list<string>
     */
    protected $hidden = [
        'access_token_hash',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'reservation_date' => 'date:Y-m-d',
            'status' => ReservationStatus::class,
            'confirmed_at' => 'datetime',
            'cancelled_at' => 'datetime',
        ];
    }

    public function restaurant(): BelongsTo
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /**
     * Restricts reservation queries to records the authenticated operator is permitted to access.
     *
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeForOperator(Builder $query, User $user): Builder
    {
        if ($user->isAdmin()) {
            return $query;
        }

        if ($user->isStaff() && $user->restaurant_id !== null) {
            return $query->where('restaurant_id', (int) $user->restaurant_id);
        }

        return $query->whereRaw('1 = 0');
    }

    /**
     * Generates a unique, human-readable, non-sequential public booking code.
     */
    public static function generateUniqueBookingCode(?DateTimeInterface $date = null): string
    {
        $tz = new DateTimeZone('Asia/Jakarta');
        $datePart = $date !== null
            ? (new DateTimeImmutable($date->format('Y-m-d'), $tz))->format('ymd')
            : Carbon::now($tz)->format('ymd');

        $alphabet = self::BOOKING_CODE_ALPHABET;
        $maxIdx = strlen($alphabet) - 1;

        for ($attempt = 0; $attempt < 20; $attempt++) {
            $suffix = '';
            for ($i = 0; $i < 6; $i++) {
                $suffix .= $alphabet[random_int(0, $maxIdx)];
            }

            $candidate = "BM-{$datePart}-{$suffix}";
            if (! self::where('booking_code', $candidate)->exists()) {
                return $candidate;
            }
        }

        return 'BM-' . $datePart . '-' . strtoupper(bin2hex(random_bytes(4)));
    }

    /**
     * Generates a high-entropy one-time plaintext access token and its SHA-256 hex digest.
     *
     * @return array{plain: string, hash: string}
     */
    public static function generateAccessTokenPair(): array
    {
        $plain = bin2hex(random_bytes(32));

        return [
            'plain' => $plain,
            'hash' => self::hashAccessToken($plain),
        ];
    }

    /**
     * Computes the lowercase SHA-256 hexadecimal digest of a plaintext token.
     */
    public static function hashAccessToken(string $plainToken): string
    {
        return hash('sha256', trim($plainToken));
    }

    /**
     * Verifies a candidate plaintext token against the stored SHA-256 digest in constant time.
     */
    public function verifyAccessToken(?string $plainToken): bool
    {
        if (! is_string($plainToken)) {
            return false;
        }

        $trimmed = trim($plainToken);
        if ($trimmed === '' || ! is_string($this->access_token_hash) || $this->access_token_hash === '') {
            return false;
        }

        return hash_equals($this->access_token_hash, self::hashAccessToken($trimmed));
    }

    /**
     * Controlled factory method to create a new pending guest reservation.
     *
     * @param  array<string, mixed>  $validated
     * @return array{reservation: self, access_token: string}
     */
    public static function createPendingForGuest(Restaurant $restaurant, array $validated): array
    {
        $tokenPair = self::generateAccessTokenPair();
        $dateStr = (string) $validated['date'];
        $dateObj = new DateTimeImmutable($dateStr, new DateTimeZone('Asia/Jakarta'));

        $reservation = new self([
            'restaurant_id' => $restaurant->id,
            'guest_name' => trim((string) $validated['name']),
            'guest_phone' => isset($validated['phone']) && trim((string) $validated['phone']) !== ''
                ? trim((string) $validated['phone'])
                : null,
            'guest_email' => isset($validated['email']) && trim((string) $validated['email']) !== ''
                ? trim((string) $validated['email'])
                : null,
            'reservation_date' => $dateStr,
            'reservation_time' => trim((string) $validated['time']),
            'party_size_code' => trim((string) $validated['guests']),
            'notes' => isset($validated['notes']) && trim((string) $validated['notes']) !== ''
                ? trim((string) $validated['notes'])
                : null,
            'idempotency_key' => isset($validated['idempotency_key']) && trim((string) $validated['idempotency_key']) !== ''
                ? trim((string) $validated['idempotency_key'])
                : null,
        ]);

        // Set sensitive non-fillable attributes explicitly via controlled domain assignment
        $reservation->restaurant_id = $restaurant->id;
        $reservation->booking_code = self::generateUniqueBookingCode($dateObj);
        $reservation->access_token_hash = $tokenPair['hash'];
        $reservation->status = ReservationStatus::Pending;
        $reservation->restaurant_name_snapshot = $restaurant->name;
        $reservation->save();

        $reservation->setRelation('restaurant', $restaurant);

        return [
            'reservation' => $reservation,
            'access_token' => $tokenPair['plain'],
        ];
    }

    /**
     * Checks whether an incoming validated payload matches this reservation's parameters
     * for safe idempotency replay validation.
     *
     * @param  array<string, mixed>  $validated
     */
    public function matchesIdempotentPayload(int $restaurantId, array $validated): bool
    {
        $storedDate = $this->reservation_date instanceof DateTimeInterface
            ? $this->reservation_date->format('Y-m-d')
            : substr((string) $this->reservation_date, 0, 10);

        $inPhone = isset($validated['phone']) && trim((string) $validated['phone']) !== ''
            ? trim((string) $validated['phone'])
            : null;
        $inEmail = isset($validated['email']) && trim((string) $validated['email']) !== ''
            ? trim((string) $validated['email'])
            : null;
        $inNotes = isset($validated['notes']) && trim((string) $validated['notes']) !== ''
            ? trim((string) $validated['notes'])
            : null;

        return (int) $this->restaurant_id === $restaurantId
            && $storedDate === trim((string) ($validated['date'] ?? ''))
            && $this->reservation_time === trim((string) ($validated['time'] ?? ''))
            && $this->party_size_code === trim((string) ($validated['guests'] ?? ''))
            && $this->guest_name === trim((string) ($validated['name'] ?? ''))
            && $this->guest_phone === $inPhone
            && $this->guest_email === $inEmail
            && $this->notes === $inNotes;
    }

    /**
     * Enforces valid status transitions on the model.
     *
     * @throws DomainException
     */
    public function transitionStatusTo(ReservationStatus $target, bool $byGuest = false): void
    {
        $current = $this->status instanceof ReservationStatus
            ? $this->status
            : ReservationStatus::from((string) $this->status);

        if (! $current->canTransitionTo($target, $byGuest)) {
            throw new DomainException(
                "Invalid reservation status transition from '{$current->value}' to '{$target->value}'."
            );
        }

        $this->status = $target;
    }

    /**
     * Cancels an eligible pending reservation on behalf of the guest.
     *
     * @throws DomainException
     */
    public function cancelByGuest(?string $reason = null, ?DateTimeInterface $now = null): self
    {
        $this->transitionStatusTo(ReservationStatus::Cancelled, byGuest: true);

        $this->cancelled_at = $now !== null ? Carbon::instance($now) : now();
        $this->cancelled_by = 'guest';
        $this->cancellation_reason = ($reason !== null && trim($reason) !== '')
            ? trim($reason)
            : null;
        $this->save();

        return $this;
    }

    /**
     * Applies an authenticated Staff/Admin lifecycle transition using the model state machine.
     *
     * @throws DomainException
     */
    public function applyOperatorTransition(
        ReservationStatus $target,
        User $actor,
        ?string $statusNote = null,
        ?string $cancellationReason = null,
        ?DateTimeInterface $now = null
    ): self {
        $this->transitionStatusTo($target, byGuest: false);

        $timestamp = $now !== null ? Carbon::instance($now) : now();
        $cleanNote = ($statusNote !== null && trim($statusNote) !== '') ? trim($statusNote) : null;
        $cleanReason = ($cancellationReason !== null && trim($cancellationReason) !== '') ? trim($cancellationReason) : null;

        if ($target === ReservationStatus::Confirmed) {
            $this->confirmed_at = $this->confirmed_at ?? $timestamp;
        }

        if ($target === ReservationStatus::Cancelled) {
            $this->cancelled_at = $timestamp;
            $this->cancelled_by = $actor->resolvedRole()->value;
            $this->cancellation_reason = $cleanReason ?? $cleanNote;
        }

        if ($target === ReservationStatus::Rejected) {
            $effectiveDeclineReason = $cleanNote ?? $cleanReason;
            if ($cleanReason !== null) {
                $this->cancellation_reason = $cleanReason;
            }
            if ($effectiveDeclineReason !== null) {
                $this->status_note = $effectiveDeclineReason;
            }
        } elseif ($cleanNote !== null) {
            $this->status_note = $cleanNote;
        }

        $this->save();

        return $this;
    }

    /**
     * Serializes the reservation for public API responses without exposing internal IDs or hashes.
     *
     * @return array<string, mixed>
     */
    public function toPublicApiArray(?string $plainAccessToken = null): array
    {
        $restaurant = $this->relationLoaded('restaurant') ? $this->restaurant : $this->restaurant()->first();
        $statusValue = $this->status instanceof ReservationStatus
            ? $this->status->value
            : (string) $this->status;
        $dateString = $this->reservation_date instanceof DateTimeInterface
            ? $this->reservation_date->format('Y-m-d')
            : substr((string) $this->reservation_date, 0, 10);

        $payload = [
            'booking_code' => $this->booking_code,
            'status' => $statusValue,
            'status_note' => $this->status_note,
            'restaurant' => $restaurant !== null ? [
                'id' => $restaurant->slug,
                'slug' => $restaurant->slug,
                'name' => $restaurant->name,
                'category' => $restaurant->category,
                'cuisine' => $restaurant->cuisine,
                'location' => $restaurant->location,
            ] : [
                'id' => null,
                'slug' => null,
                'name' => $this->restaurant_name_snapshot,
                'category' => null,
                'cuisine' => null,
                'location' => null,
            ],
            'restaurant_name' => $this->restaurant_name_snapshot,
            'date' => $dateString,
            'time' => $this->reservation_time,
            'guests' => $this->party_size_code,
            'name' => $this->guest_name,
            'phone' => $this->guest_phone,
            'email' => $this->guest_email,
            'notes' => $this->notes,
            'confirmed_at' => $this->confirmed_at?->toIso8601String(),
            'cancelled_at' => $this->cancelled_at?->toIso8601String(),
            'cancelled_by' => $this->cancelled_by,
            'cancellation_reason' => $this->cancellation_reason,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];

        if ($plainAccessToken !== null) {
            $payload['access_token'] = $plainAccessToken;
        }

        return $payload;
    }

    /**
     * Serializes the reservation for authenticated Staff/Admin operational responses.
     * Reuses safe serialization without exposing internal primary keys or token hashes.
     *
     * @return array<string, mixed>
     */
    public function toAdminApiArray(): array
    {
        $status = $this->status instanceof ReservationStatus
            ? $this->status
            : ReservationStatus::from((string) $this->status);

        $payload = $this->toPublicApiArray();
        $payload['allowed_transitions'] = array_map(
            static fn (ReservationStatus $target): string => $target->value,
            $status->allowedTransitions(byGuest: false)
        );
        $payload['is_terminal'] = $status->isTerminal();

        return $payload;
    }
}
