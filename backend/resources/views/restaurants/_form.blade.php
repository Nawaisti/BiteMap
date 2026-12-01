@php
    $encodeJson = static function (mixed $value, bool $isObject = false): string {
        if ($value === null || $value === []) {
            return $isObject ? '{}' : '[]';
        }
        return json_encode($value, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
            ?: ($isObject ? '{}' : '[]');
    };
@endphp

<div class="grid-2">
    <div class="field">
        <label for="name">Nama Restoran *</label>
        <input id="name" name="name" type="text" required maxlength="160"
               value="{{ old('name', $restaurant->name) }}"
               placeholder="Contoh: Okiru Ramen">
        @error('name') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="slug">Identifier Slug</label>
        <input id="slug" name="slug" type="text" maxlength="120"
               value="{{ old('slug', $restaurant->slug) }}"
               placeholder="Dibuat otomatis dari nama jika kosong (mis. okiru-ramen)">
        <span class="hint">Hanya huruf kecil, angka, dan tanda hubung (-). Menjaga ID kanonik BiteMap.</span>
        @error('slug') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-3">
    <div class="field">
        <label for="category">Kategori *</label>
        <input id="category" name="category" type="text" required maxlength="80"
               value="{{ old('category', $restaurant->category) }}"
               placeholder="Contoh: Asian Food">
        @error('category') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="cuisine">Jenis Kuliner</label>
        <input id="cuisine" name="cuisine" type="text" maxlength="120"
               value="{{ old('cuisine', $restaurant->cuisine) }}"
               placeholder="Contoh: Japanese • Ramen Bar">
        @error('cuisine') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="atlas_stop_order">Urutan Atlas Stop</label>
        <input id="atlas_stop_order" name="atlas_stop_order" type="number" min="1" max="999"
               value="{{ old('atlas_stop_order', $restaurant->atlas_stop_order) }}"
               placeholder="Contoh: 1, 2, 3">
        @error('atlas_stop_order') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="location">Alamat Lengkap *</label>
        <input id="location" name="location" type="text" required maxlength="255"
               value="{{ old('location', $restaurant->location) }}"
               placeholder="Contoh: Jl. Bandung No. 5, Penanggungan, Kec. Klojen, Kota Malang, Jawa Timur 65113">
        @error('location') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="phone">Nomor Telepon</label>
        <input id="phone" name="phone" type="text" maxlength="60"
               value="{{ old('phone', $restaurant->phone) }}"
               placeholder="Contoh: +62 822-2897-8497">
        @error('phone') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-3">
    <div class="field">
        <label for="latitude">Latitude (Lintang) *</label>
        <input id="latitude" name="latitude" type="number" step="0.0000001" required
               value="{{ old('latitude', $restaurant->latitude) }}"
               placeholder="-7.9617932">
        @error('latitude') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="longitude">Longitude (Bujur) *</label>
        <input id="longitude" name="longitude" type="number" step="0.0000001" required
               value="{{ old('longitude', $restaurant->longitude) }}"
               placeholder="112.623681">
        @error('longitude') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="rating">Rating (0–5)</label>
        <input id="rating" name="rating" type="number" step="0.1" min="0" max="5"
               value="{{ old('rating', $restaurant->rating) }}"
               placeholder="4.8">
        @error('rating') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="distance">Jarak dari Pusat (km)</label>
        <input id="distance" name="distance" type="number" step="0.1" min="0" max="500"
               value="{{ old('distance', $restaurant->distance) }}"
               placeholder="0.8">
        @error('distance') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="hero_image">Path Gambar Bawaan / Legacy (Opsional)</label>
        <input id="hero_image" name="hero_image" type="text" maxlength="255"
               value="{{ old('hero_image', $restaurant->hero_image) }}"
               placeholder="assets/restaurants/okiru-ramen/source/...">
        <span class="hint">Dipakai sebagai fallback jika belum mengunggah file foto restoran di bawah.</span>
        @error('hero_image') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="field">
    <label for="image">Foto Restoran (Unggah Gambar)</label>
    @if ($restaurant->exists && $restaurant->image)
        <div style="margin-bottom: 10px;">
            <div class="hint" style="margin-bottom: 6px;">Gambar saat ini:</div>
            <img src="{{ asset('storage/' . $restaurant->image) }}"
                 alt="{{ $restaurant->name }}"
                 style="max-width: 240px; max-height: 150px; object-fit: cover; border-radius: 10px; border: 1px solid var(--border); display: block;">
            <div class="hint" style="margin-top: 4px;">Path tersimpan: <code>{{ $restaurant->image }}</code></div>
        </div>
    @endif
    <input id="image" name="image" type="file" accept="image/*">
    <span class="hint">Format yang diizinkan: JPG, JPEG, PNG, atau WEBP. Ukuran maksimal 2 MB (2048 KB).</span>
    @error('image') <span class="field-error">{{ $message }}</span> @enderror
</div>

<div class="grid-2">
    <div class="field">
        <label for="website">URL Website</label>
        <input id="website" name="website" type="url" maxlength="255"
               value="{{ old('website', $restaurant->website) }}"
               placeholder="https://...">
        @error('website') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="external_menu_url">URL Menu Eksternal</label>
        <input id="external_menu_url" name="external_menu_url" type="url" maxlength="255"
               value="{{ old('external_menu_url', $restaurant->external_menu_url) }}"
               placeholder="https://...">
        @error('external_menu_url') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="maps_url">URL Google Maps</label>
        <input id="maps_url" name="maps_url" type="url" maxlength="255"
               value="{{ old('maps_url', $restaurant->maps_url) }}"
               placeholder="https://www.google.com/maps/...">
        @error('maps_url') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="instagram_url">URL Instagram</label>
        <input id="instagram_url" name="instagram_url" type="url" maxlength="255"
               value="{{ old('instagram_url', $restaurant->instagram_url) }}"
               placeholder="https://www.instagram.com/...">
        @error('instagram_url') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="field">
    <label for="description">Deskripsi Singkat</label>
    <textarea id="description" name="description" rows="3"
              placeholder="Ringkasan editorial singkat mengenai restoran">{{ old('description', $restaurant->description) }}</textarea>
    @error('description') <span class="field-error">{{ $message }}</span> @enderror
</div>

<div class="field" style="flex-direction: row; align-items: center; gap: 10px;">
    <input type="hidden" name="reservation_enabled" value="0">
    <input id="reservation_enabled" name="reservation_enabled" type="checkbox" value="1"
           style="width: auto;"
           {{ old('reservation_enabled', $restaurant->reservation_enabled) ? 'checked' : '' }}>
    <label for="reservation_enabled" style="margin: 0;">Aktifkan reservasi meja online</label>
    @error('reservation_enabled') <span class="field-error">{{ $message }}</span> @enderror
</div>

<div class="grid-2">
    <div class="field">
        <label for="hours_json">Jam Operasional (Objek JSON)</label>
        <textarea id="hours_json" name="hours_json" rows="6" class="mono">{{ old('hours_json', $encodeJson($restaurant->hours, true)) }}</textarea>
        @error('hours') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="external_links_json">Tautan Eksternal (Array JSON)</label>
        <textarea id="external_links_json" name="external_links_json" rows="6" class="mono">{{ old('external_links_json', $encodeJson($restaurant->external_links)) }}</textarea>
        @error('external_links') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="gallery_json">Galeri Foto (Array JSON)</label>
        <textarea id="gallery_json" name="gallery_json" rows="6" class="mono">{{ old('gallery_json', $encodeJson($restaurant->gallery)) }}</textarea>
        @error('gallery') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="menu_json">Kategori &amp; Daftar Menu (Array JSON)</label>
        <textarea id="menu_json" name="menu_json" rows="6" class="mono">{{ old('menu_json', $encodeJson($restaurant->menu)) }}</textarea>
        @error('menu') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>
