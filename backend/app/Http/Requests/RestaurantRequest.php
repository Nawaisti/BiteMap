<?php

namespace App\Http\Requests;

use App\Models\Restaurant;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class RestaurantRequest extends FormRequest
{
    /**
     * Tracks JSON textarea inputs that failed decoding so validation can report clean field errors.
     *
     * @var array<string, true>
     */
    private array $invalidJsonFields = [];

    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $merged = [];

        if ($this->has('slug')) {
            $rawSlug = trim((string) $this->input('slug'));
            if ($rawSlug !== '') {
                $merged['slug'] = strtolower($rawSlug);
            } elseif ($this->isMethod('POST') || $this->isMethod('PUT')) {
                $generated = Str::slug((string) $this->input('name', ''));
                if ($generated !== '') {
                    $merged['slug'] = $generated;
                }
            }
        } elseif ($this->isMethod('POST')) {
            $generated = Str::slug((string) $this->input('name', ''));
            if ($generated !== '') {
                $merged['slug'] = $generated;
            }
        }

        if ($this->has('reservation_enabled')) {
            $val = $this->input('reservation_enabled');
            if (is_string($val)) {
                $lower = strtolower(trim($val));
                if (in_array($lower, ['1', 'true', 'yes', 'on'], true)) {
                    $merged['reservation_enabled'] = true;
                } elseif (in_array($lower, ['0', 'false', 'no', 'off', ''], true)) {
                    $merged['reservation_enabled'] = false;
                }
            }
        }

        foreach (['hours', 'gallery', 'menu', 'external_links'] as $field) {
            $jsonAlias = "{$field}_json";
            if (! $this->has($field) && ! $this->has($jsonAlias)) {
                continue;
            }

            $raw = $this->has($field) ? $this->input($field) : $this->input($jsonAlias);

            if ($raw === null || (is_string($raw) && trim($raw) === '')) {
                $merged[$field] = [];
                continue;
            }

            if (is_string($raw)) {
                $decoded = json_decode($raw, true);
                if (json_last_error() !== JSON_ERROR_NONE || ! is_array($decoded)) {
                    $this->invalidJsonFields[$field] = true;
                    continue;
                }
                $merged[$field] = $decoded;
            }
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
        $req = $this->isMethod('PATCH') ? 'sometimes' : 'required';
        $currentId = $this->currentRestaurantId();

        return [
            'slug' => [
                $this->isMethod('POST') ? 'required' : 'sometimes',
                'string',
                'max:120',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::unique('restaurants', 'slug')->ignore($currentId),
            ],
            'atlas_stop_order' => ['nullable', 'integer', 'min:1', 'max:999'],
            'name' => [$req, 'string', 'max:160'],
            'category' => [$req, 'string', 'max:80'],
            'cuisine' => ['nullable', 'string', 'max:120'],
            'rating' => ['nullable', 'numeric', 'between:0,5'],
            'distance' => ['nullable', 'numeric', 'between:0,500'],
            'description' => ['nullable', 'string'],
            'location' => [$req, 'string', 'max:255'],
            'latitude' => [$req, 'numeric', 'between:-90,90'],
            'longitude' => [$req, 'numeric', 'between:-180,180'],
            'phone' => ['nullable', 'string', 'max:60'],
            'website' => ['nullable', 'url', 'max:255'],
            'external_menu_url' => ['nullable', 'url', 'max:255'],
            'maps_url' => ['nullable', 'url', 'max:255'],
            'instagram_url' => ['nullable', 'url', 'max:255'],
            'hero_image' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'reservation_enabled' => ['sometimes', 'boolean'],
            'hours' => ['nullable', 'array'],
            'hours.*' => ['nullable', 'string', 'max:80'],
            'gallery' => ['nullable', 'array'],
            'menu' => ['nullable', 'array'],
            'external_links' => ['nullable', 'array'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'image.file' => 'Berkas gambar restoran tidak valid atau gagal diunggah.',
            'image.image' => 'File yang diunggah harus berupa gambar yang valid.',
            'image.mimes' => 'Format gambar harus JPG, JPEG, PNG, atau WEBP.',
            'image.max' => 'Ukuran gambar maksimal 2 MB (2048 KB).',
            'name.required' => 'Nama restoran wajib diisi.',
            'name.string' => 'Nama restoran harus berupa teks.',
            'name.max' => 'Nama restoran maksimal 160 karakter.',
            'slug.required' => 'Slug restoran wajib diisi.',
            'slug.regex' => 'Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).',
            'slug.unique' => 'Slug restoran sudah digunakan.',
            'category.required' => 'Kategori restoran wajib diisi.',
            'category.max' => 'Kategori restoran maksimal 80 karakter.',
            'location.required' => 'Alamat restoran wajib diisi.',
            'location.max' => 'Alamat restoran maksimal 255 karakter.',
            'latitude.required' => 'Koordinat lintang (latitude) wajib diisi.',
            'latitude.numeric' => 'Latitude harus berupa angka.',
            'latitude.between' => 'Latitude harus bernilai antara -90 sampai 90.',
            'longitude.required' => 'Koordinat bujur (longitude) wajib diisi.',
            'longitude.numeric' => 'Longitude harus berupa angka.',
            'longitude.between' => 'Longitude harus bernilai antara -180 sampai 180.',
            'rating.numeric' => 'Rating harus berupa angka.',
            'rating.between' => 'Rating harus bernilai antara 0 sampai 5.',
            'distance.numeric' => 'Jarak harus berupa angka.',
            'distance.between' => 'Jarak harus bernilai antara 0 sampai 500 km.',
            'website.url' => 'URL website harus diawali http:// atau https://.',
            'external_menu_url.url' => 'URL menu eksternal harus diawali http:// atau https://.',
            'maps_url.url' => 'URL Google Maps harus diawali http:// atau https://.',
            'instagram_url.url' => 'URL Instagram harus diawali http:// atau https://.',
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                foreach (array_keys($this->invalidJsonFields) as $field) {
                    $validator->errors()->add($field, "Kolom {$field} harus berisi format JSON yang valid.");
                }
            },
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function validatedPayload(): array
    {
        $validated = $this->validated();
        unset($validated['image']);

        foreach (['hours', 'gallery', 'menu', 'external_links'] as $jsonField) {
            if (array_key_exists($jsonField, $validated) && $validated[$jsonField] === null) {
                $validated[$jsonField] = [];
            }
        }

        return $validated;
    }

    private function currentRestaurantId(): ?int
    {
        $routeParam = $this->route('restaurant');
        if ($routeParam instanceof Restaurant) {
            return $routeParam->id;
        }

        if (is_string($routeParam) && $routeParam !== '') {
            return Restaurant::findByIdentifier($routeParam)?->id;
        }

        return null;
    }
}
