<?php

namespace App\Http\Requests;

use App\Enums\ReservationStatus;
use App\Http\Controllers\Api\ReservationController;
use App\Models\Reservation;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateReservationStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        if ($user === null || (! $user->isAdmin() && ! $user->isStaff())) {
            return false;
        }

        // Enforce Staff ownership authorization before payload validation to avoid 422 leakage across restaurants.
        if ($user->isStaff()) {
            $bookingCode = (string) $this->route('bookingCode', '');
            if (ReservationController::isValidPublicBookingCode($bookingCode)) {
                $reservation = Reservation::where('booking_code', trim($bookingCode))->first();
                if ($reservation !== null && ! $user->can('updateStatus', $reservation)) {
                    return false;
                }
            }
        }

        return true;
    }

    protected function prepareForValidation(): void
    {
        $merged = [];

        if ($this->has('status')) {
            $rawStatus = $this->input('status');
            $merged['status'] = is_string($rawStatus) ? strtolower(trim($rawStatus)) : $rawStatus;
        }

        if ($this->has('status_note')) {
            $rawNote = $this->input('status_note');
            $trimmed = is_string($rawNote) ? trim($rawNote) : '';
            $merged['status_note'] = $trimmed !== '' ? $trimmed : null;
        }

        if ($this->has('cancellation_reason')) {
            $rawReason = $this->input('cancellation_reason');
            $trimmed = is_string($rawReason) ? trim($rawReason) : '';
            $merged['cancellation_reason'] = $trimmed !== '' ? $trimmed : null;
        } elseif ($this->has('reason')) {
            $rawReason = $this->input('reason');
            $trimmed = is_string($rawReason) ? trim($rawReason) : '';
            $merged['cancellation_reason'] = $trimmed !== '' ? $trimmed : null;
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
            'status' => ['required', 'string', Rule::enum(ReservationStatus::class)],
            'status_note' => ['nullable', 'string', 'max:255'],
            'cancellation_reason' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function targetStatus(): ReservationStatus
    {
        return ReservationStatus::from((string) $this->validated('status'));
    }
}
