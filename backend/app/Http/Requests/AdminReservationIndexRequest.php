<?php

namespace App\Http\Requests;

use App\Enums\ReservationStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class AdminReservationIndexRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        return $user !== null && ($user->isAdmin() || $user->isStaff());
    }

    protected function prepareForValidation(): void
    {
        $merged = [];

        if ($this->has('status')) {
            $rawStatus = strtolower(trim((string) $this->input('status', '')));
            $merged['status'] = ($rawStatus === '' || $rawStatus === 'all') ? null : $rawStatus;
        }

        if ($this->has('date')) {
            $rawDate = trim((string) $this->input('date', ''));
            $merged['date'] = $rawDate !== '' ? $rawDate : null;
        }

        foreach (['restaurant', 'restaurant_id'] as $key) {
            if ($this->has($key)) {
                $rawRest = trim((string) $this->input($key, ''));
                $merged[$key] = ($rawRest === '' || strtolower($rawRest) === 'all') ? null : $rawRest;
            }
        }

        if ($this->has('q')) {
            $rawSearch = trim((string) $this->input('q', ''));
            $merged['q'] = $rawSearch !== '' ? $rawSearch : null;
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
            'status' => ['nullable', 'string', Rule::in(ReservationStatus::values())],
            'date' => ['nullable', 'date_format:Y-m-d'],
            'restaurant' => ['nullable', 'string', 'max:120', 'regex:/^[A-Za-z0-9_-]+$/'],
            'restaurant_id' => ['nullable', 'string', 'max:120', 'regex:/^[A-Za-z0-9_-]+$/'],
            'q' => ['nullable', 'string', 'max:80'],
            'per_page' => ['nullable', 'integer', 'min:1', 'max:50'],
            'page' => ['nullable', 'integer', 'min:1'],
        ];
    }
}
