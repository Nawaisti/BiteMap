<?php

namespace App\Http\Requests;

use App\Models\Reservation;
use App\Models\Restaurant;
use DateTimeImmutable;
use DateTimeZone;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreReservationRequest extends FormRequest
{
    private ?Restaurant $resolvedRestaurant = null;

    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $merged = [];

        $rawRestId = $this->input('restaurant_id', $this->input('restaurant'));
        if ($rawRestId !== null) {
            $merged['restaurant_id'] = trim((string) $rawRestId);
        }

        if ($this->has('date')) {
            $merged['date'] = trim((string) $this->input('date'));
        }

        if ($this->has('time')) {
            $merged['time'] = trim((string) $this->input('time'));
        }

        $rawGuests = $this->input('guests', $this->input('party_size_code'));
        if ($rawGuests !== null) {
            $merged['guests'] = trim((string) $rawGuests);
        }

        $rawName = $this->input('name', $this->input('guest_name'));
        if ($rawName !== null) {
            $merged['name'] = trim((string) $rawName);
        }

        foreach ([
            'phone' => 'guest_phone',
            'email' => 'guest_email',
            'notes' => 'notes',
        ] as $field => $alias) {
            if ($this->has($field) || $this->has($alias)) {
                $val = $this->input($field, $this->input($alias));
                $trimmed = is_string($val) || is_numeric($val) ? trim((string) $val) : '';
                $merged[$field] = $trimmed !== '' ? $trimmed : null;
            }
        }

        $headerKey = $this->header('X-Idempotency-Key');
        $rawIdempotency = $this->has('idempotency_key')
            ? $this->input('idempotency_key')
            : $headerKey;
        if ($rawIdempotency !== null) {
            $trimmedKey = is_string($rawIdempotency) || is_numeric($rawIdempotency)
                ? trim((string) $rawIdempotency)
                : '';
            $merged['idempotency_key'] = $trimmedKey !== '' ? $trimmedKey : null;
        }

        if ($merged !== []) {
            $this->merge($merged);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'restaurant_id' => ['required', 'string', 'max:120'],
            'date' => ['required', 'string', 'regex:/^\d{4}-\d{2}-\d{2}$/'],
            'time' => ['required', 'string', 'regex:/^(?:[01]\d|2[0-3]):[0-5]\d$/'],
            'guests' => ['required', 'string', Rule::in(Reservation::ALLOWED_PARTY_SIZES)],
            'name' => ['required', 'string', 'min:1', 'max:100'],
            'phone' => ['nullable', 'string', 'max:30', 'regex:/^[0-9+\-().\s]+$/'],
            'email' => ['nullable', 'string', 'email', 'max:160'],
            'notes' => ['nullable', 'string', 'max:500'],
            'idempotency_key' => ['nullable', 'string', 'max:64', 'regex:/^[A-Za-z0-9._:-]+$/'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $phone = $this->input('phone');
                if (is_string($phone) && $phone !== '') {
                    $digitCount = preg_match_all('/\d/', $phone);
                    if ($digitCount < 6) {
                        $validator->errors()->add(
                            'phone',
                            'The phone field must contain at least 6 digits when provided.'
                        );
                    }
                }

                $tz = new DateTimeZone('Asia/Jakarta');
                $dateStr = (string) $this->input('date', '');
                $dateValid = false;
                if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateStr)) {
                    $parsed = DateTimeImmutable::createFromFormat('!Y-m-d', $dateStr, $tz);
                    $errs = DateTimeImmutable::getLastErrors();
                    if (
                        $parsed !== false &&
                        $parsed->format('Y-m-d') === $dateStr &&
                        (! is_array($errs) || ($errs['warning_count'] === 0 && $errs['error_count'] === 0))
                    ) {
                        $dateValid = true;
                    } else {
                        $validator->errors()->add('date', 'The date field must be a valid calendar date.');
                    }
                }

                $restIdentifier = trim((string) $this->input('restaurant_id', ''));
                if ($restIdentifier === '') {
                    return;
                }

                $this->resolvedRestaurant = Restaurant::findByIdentifier($restIdentifier);
                if ($this->resolvedRestaurant === null) {
                    $validator->errors()->add('restaurant_id', 'The selected restaurant does not exist.');
                    return;
                }

                // If a structurally valid idempotency_key already matches an existing reservation
                // for this restaurant, defer to ReservationController::store() so legitimate retries
                // or payload-mismatch checks succeed even after the reservation time passes or
                // online reservations are subsequently disabled.
                if ($this->hasExistingScopedIdempotencyRecord($this->resolvedRestaurant)) {
                    return;
                }

                $timeStr = (string) $this->input('time', '');
                $timeValid = (bool) preg_match('/^(?:[01]\d|2[0-3]):[0-5]\d$/', $timeStr);

                $this->validateNewBookingAvailability(
                    $validator,
                    $this->resolvedRestaurant,
                    $dateValid,
                    $dateStr,
                    $timeValid,
                    $timeStr
                );
            },
        ];
    }

    /**
     * Checks whether a structurally valid idempotency_key on the request already
     * corresponds to a persisted reservation for the resolved restaurant.
     */
    public function hasExistingScopedIdempotencyRecord(Restaurant $restaurant): bool
    {
        $idempotencyKey = trim((string) $this->input('idempotency_key', ''));
        if (
            $idempotencyKey === '' ||
            strlen($idempotencyKey) > 64 ||
            ! preg_match('/^[A-Za-z0-9._:-]+$/', $idempotencyKey)
        ) {
            return false;
        }

        return Reservation::where('restaurant_id', $restaurant->id)
            ->where('idempotency_key', $idempotencyKey)
            ->exists();
    }

    /**
     * Evaluates whether a new reservation request satisfies restaurant availability,
     * operating hours, and minimum lead-time rules.
     */
    protected function validateNewBookingAvailability(
        Validator $validator,
        Restaurant $restaurant,
        bool $dateValid,
        string $dateStr,
        bool $timeValid,
        string $timeStr
    ): void {
        if (! $restaurant->reservation_enabled) {
            $validator->errors()->add(
                'restaurant_id',
                "Online reservations are currently unavailable for {$restaurant->name}."
            );
            return;
        }

        if ($dateValid && $timeValid) {
            $check = $restaurant->acceptsReservationAt($dateStr, $timeStr);
            if (! $check['accepted']) {
                $targetField = $check['field'] ?? 'time';
                $validator->errors()->add(
                    $targetField,
                    $check['message'] ?? 'The requested reservation date and time cannot be accepted.'
                );
            }
        }
    }

    public function resolvedRestaurant(): ?Restaurant
    {
        if ($this->resolvedRestaurant === null) {
            $id = trim((string) $this->input('restaurant_id', ''));
            if ($id !== '') {
                $this->resolvedRestaurant = Restaurant::findByIdentifier($id);
            }
        }

        return $this->resolvedRestaurant;
    }

    /**
     * @return array<string, mixed>
     */
    public function validatedPayload(): array
    {
        return $this->validated();
    }
}
