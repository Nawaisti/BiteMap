<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class LookupReservationsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'credentials' => ['required', 'array', 'min:1', 'max:25'],
            'credentials.*.booking_code' => ['required', 'string', 'max:24', 'regex:/^[A-Za-z0-9-]+$/'],
            'credentials.*.access_token' => ['required', 'string', 'min:16', 'max:128'],
        ];
    }
}
