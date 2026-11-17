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
        <label for="name">Restaurant Name *</label>
        <input id="name" name="name" type="text" required maxlength="160"
               value="{{ old('name', $restaurant->name) }}"
               placeholder="e.g. Okiru Ramen">
        @error('name') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="slug">Slug Identifier</label>
        <input id="slug" name="slug" type="text" maxlength="120"
               value="{{ old('slug', $restaurant->slug) }}"
               placeholder="Auto-generated from name if left blank (e.g. okiru-ramen)">
        <span class="hint">Lowercase letters, numbers, and hyphens only. Preserves canonical BiteMap IDs.</span>
        @error('slug') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-3">
    <div class="field">
        <label for="category">Category *</label>
        <input id="category" name="category" type="text" required maxlength="80"
               value="{{ old('category', $restaurant->category) }}"
               placeholder="e.g. Asian Food">
        @error('category') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="cuisine">Cuisine</label>
        <input id="cuisine" name="cuisine" type="text" maxlength="120"
               value="{{ old('cuisine', $restaurant->cuisine) }}"
               placeholder="e.g. Japanese • Ramen Bar">
        @error('cuisine') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="atlas_stop_order">Atlas Stop Order</label>
        <input id="atlas_stop_order" name="atlas_stop_order" type="number" min="1" max="999"
               value="{{ old('atlas_stop_order', $restaurant->atlas_stop_order) }}"
               placeholder="e.g. 1, 2, 3">
        @error('atlas_stop_order') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="location">Street Address *</label>
        <input id="location" name="location" type="text" required maxlength="255"
               value="{{ old('location', $restaurant->location) }}"
               placeholder="e.g. Jl. Bandung No. 5, Penanggungan, Kec. Klojen, Kota Malang, Jawa Timur 65113">
        @error('location') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="phone">Phone</label>
        <input id="phone" name="phone" type="text" maxlength="60"
               value="{{ old('phone', $restaurant->phone) }}"
               placeholder="e.g. +62 822-2897-8497">
        @error('phone') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-3">
    <div class="field">
        <label for="latitude">Latitude *</label>
        <input id="latitude" name="latitude" type="number" step="0.0000001" required
               value="{{ old('latitude', $restaurant->latitude) }}"
               placeholder="-7.9617932">
        @error('latitude') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="longitude">Longitude *</label>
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
        <label for="distance">Distance (km)</label>
        <input id="distance" name="distance" type="number" step="0.1" min="0" max="500"
               value="{{ old('distance', $restaurant->distance) }}"
               placeholder="0.8">
        @error('distance') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="hero_image">Hero Image Path</label>
        <input id="hero_image" name="hero_image" type="text" maxlength="255"
               value="{{ old('hero_image', $restaurant->hero_image) }}"
               placeholder="assets/restaurants/okiru-ramen/source/...">
        @error('hero_image') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="website">Website URL</label>
        <input id="website" name="website" type="url" maxlength="255"
               value="{{ old('website', $restaurant->website) }}"
               placeholder="https://...">
        @error('website') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="external_menu_url">External Menu URL</label>
        <input id="external_menu_url" name="external_menu_url" type="url" maxlength="255"
               value="{{ old('external_menu_url', $restaurant->external_menu_url) }}"
               placeholder="https://...">
        @error('external_menu_url') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="maps_url">Google Maps URL</label>
        <input id="maps_url" name="maps_url" type="url" maxlength="255"
               value="{{ old('maps_url', $restaurant->maps_url) }}"
               placeholder="https://www.google.com/maps/...">
        @error('maps_url') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="instagram_url">Instagram URL</label>
        <input id="instagram_url" name="instagram_url" type="url" maxlength="255"
               value="{{ old('instagram_url', $restaurant->instagram_url) }}"
               placeholder="https://www.instagram.com/...">
        @error('instagram_url') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="field">
    <label for="description">Description</label>
    <textarea id="description" name="description" rows="3"
              placeholder="Short culinary editorial summary">{{ old('description', $restaurant->description) }}</textarea>
    @error('description') <span class="field-error">{{ $message }}</span> @enderror
</div>

<div class="field" style="flex-direction: row; align-items: center; gap: 10px;">
    <input type="hidden" name="reservation_enabled" value="0">
    <input id="reservation_enabled" name="reservation_enabled" type="checkbox" value="1"
           style="width: auto;"
           {{ old('reservation_enabled', $restaurant->reservation_enabled) ? 'checked' : '' }}>
    <label for="reservation_enabled" style="margin: 0;">Table reservations enabled</label>
    @error('reservation_enabled') <span class="field-error">{{ $message }}</span> @enderror
</div>

<div class="grid-2">
    <div class="field">
        <label for="hours_json">Opening Hours (JSON Object)</label>
        <textarea id="hours_json" name="hours_json" rows="6" class="mono">{{ old('hours_json', $encodeJson($restaurant->hours, true)) }}</textarea>
        @error('hours') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="external_links_json">External Links (JSON Array)</label>
        <textarea id="external_links_json" name="external_links_json" rows="6" class="mono">{{ old('external_links_json', $encodeJson($restaurant->external_links)) }}</textarea>
        @error('external_links') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>

<div class="grid-2">
    <div class="field">
        <label for="gallery_json">Gallery (JSON Array)</label>
        <textarea id="gallery_json" name="gallery_json" rows="6" class="mono">{{ old('gallery_json', $encodeJson($restaurant->gallery)) }}</textarea>
        @error('gallery') <span class="field-error">{{ $message }}</span> @enderror
    </div>

    <div class="field">
        <label for="menu_json">Menu Categories &amp; Items (JSON Array)</label>
        <textarea id="menu_json" name="menu_json" rows="6" class="mono">{{ old('menu_json', $encodeJson($restaurant->menu)) }}</textarea>
        @error('menu') <span class="field-error">{{ $message }}</span> @enderror
    </div>
</div>
