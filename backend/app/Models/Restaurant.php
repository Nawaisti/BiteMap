<?php

namespace App\Models;

use DateTime;
use DateTimeInterface;
use DateTimeZone;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;

class Restaurant extends Model
{
    use HasFactory;

    protected $table = 'restaurants';

    /**
     * Mass-assignable attributes for Week 9/10 CRUD and API persistence.
     *
     * @var list<string>
     */
    protected $fillable = [
        'slug',
        'atlas_stop_order',
        'name',
        'category',
        'cuisine',
        'rating',
        'distance',
        'description',
        'location',
        'latitude',
        'longitude',
        'phone',
        'website',
        'external_menu_url',
        'maps_url',
        'instagram_url',
        'hero_image',
        'reservation_enabled',
        'hours',
        'gallery',
        'menu',
        'external_links',
    ];

    /**
     * Attribute type casts aligned with legacy Restaurant::toArray() JSON types.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'atlas_stop_order' => 'integer',
            'rating' => 'float',
            'distance' => 'float',
            'latitude' => 'float',
            'longitude' => 'float',
            'reservation_enabled' => 'boolean',
            'hours' => 'array',
            'gallery' => 'array',
            'menu' => 'array',
            'external_links' => 'array',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    public function resolveRouteBinding($value, $field = null): ?self
    {
        if ($field !== null) {
            return $this->where($field, $value)->first();
        }

        return self::findByIdentifier((string) $value);
    }

    /**
     * Orders destinations by canonical STOP 01-03 order first, then insertion ID.
     */
    public function scopeOrderedForAtlas(Builder $query): Builder
    {
        return $query
            ->orderByRaw('CASE WHEN atlas_stop_order IS NULL THEN 1 ELSE 0 END ASC')
            ->orderBy('atlas_stop_order', 'asc')
            ->orderBy('id', 'asc');
    }

    /**
     * Finds a restaurant by canonical slug or numeric primary key.
     */
    public static function findByIdentifier(string $identifier): ?self
    {
        $target = trim($identifier);
        if ($target === '') {
            return null;
        }

        $bySlug = self::where('slug', $target)->first();
        if ($bySlug !== null || ! ctype_digit($target)) {
            return $bySlug;
        }

        return self::find((int) $target);
    }

    /**
     * Filters and sorts restaurants with semantics compatible with legacy ApiController.
     *
     * @param  array<string, mixed>  $params
     * @return Collection<int, self>
     */
    public static function filterForDiscovery(array $params = []): Collection
    {
        $query = trim((string) ($params['q'] ?? ''));
        $category = trim((string) ($params['category'] ?? ''));
        $cuisine = trim((string) ($params['cuisine'] ?? ''));
        $minRating = self::extractLeadingFloat($params['rating'] ?? null, 0.0);
        $maxDistance = self::extractLeadingFloat($params['distance'] ?? null, 999.0);
        $openNow = filter_var($params['open_now'] ?? false, FILTER_VALIDATE_BOOLEAN);
        $sort = trim((string) ($params['sort'] ?? 'Recommended')) ?: 'Recommended';

        $filtered = self::orderedForAtlas()->get()->filter(
            fn (self $restaurant): bool => $restaurant->matchesDiscoveryFilters(
                $query,
                $category,
                $cuisine,
                $minRating,
                $maxDistance,
                $openNow
            )
        )->values();

        return match (strtolower($sort)) {
            'rating' => $filtered->sortByDesc(fn (self $r): float => $r->rating ?? -1.0)->values(),
            'distance' => $filtered->sortBy(fn (self $r): float => $r->distance ?? 999.0)->values(),
            'name' => $filtered->sortBy(fn (self $r): string => strtolower($r->name))->values(),
            default => $filtered,
        };
    }

    public function matchesDiscoveryFilters(
        string $query,
        string $category,
        string $cuisine,
        float $minRating,
        float $maxDistance,
        bool $openNow
    ): bool {
        if ($query !== '' && ! str_contains($this->buildSearchHaystack(), strtolower($query))) {
            return false;
        }

        if ($category !== '' && strcasecmp($category, 'Category') !== 0 && strcasecmp($category, 'All') !== 0) {
            $needle = strtolower($category);
            if (! str_contains(strtolower($this->category), $needle) && ! str_contains(strtolower((string) $this->cuisine), $needle)) {
                return false;
            }
        }

        if ($cuisine !== '' && strcasecmp($cuisine, 'Cuisine') !== 0 && strcasecmp($cuisine, 'All') !== 0) {
            $needle = strtolower($cuisine);
            if (! str_contains(strtolower((string) $this->cuisine), $needle) && ! str_contains(strtolower($this->category), $needle)) {
                return false;
            }
        }

        if ($minRating > 0.0 && ($this->rating === null || $this->rating < $minRating)) {
            return false;
        }

        if ($maxDistance < 999.0 && ($this->distance === null || $this->distance > $maxDistance)) {
            return false;
        }

        if ($openNow && ! $this->isOpenNow()) {
            return false;
        }

        return true;
    }

    public function atlasStopCode(): ?string
    {
        if ($this->atlas_stop_order === null) {
            return null;
        }

        return sprintf('STOP %02d', $this->atlas_stop_order);
    }

    public function district(): string
    {
        if (preg_match('/Kec\.\s*([^,]+)/i', (string) $this->location, $matches)) {
            return trim($matches[1]);
        }

        return 'Klojen';
    }

    public function is24Hours(?string $dayName = null): bool
    {
        $hours = $this->hours ?? [];
        if (empty($hours)) {
            return false;
        }

        $dayName ??= (new DateTime('now', new DateTimeZone('Asia/Jakarta')))->format('l');
        $today = $hours[$dayName] ?? null;

        if (! is_string($today) || $today === '') {
            return false;
        }

        return (bool) (
            preg_match('/24\s*(jam|hours?)/i', $today) ||
            str_contains($today, '00:00 – 24:00') ||
            str_contains($today, '00:00 - 24:00')
        );
    }

    public function isOpenNow(?DateTimeInterface $now = null): bool
    {
        $hours = $this->hours ?? [];
        if (empty($hours)) {
            return false;
        }

        $now ??= new DateTime('now', new DateTimeZone('Asia/Jakarta'));
        $dayName = $now->format('l');
        $today = $hours[$dayName] ?? null;

        if (! is_string($today) || $today === '') {
            return false;
        }

        if ($this->is24Hours($dayName)) {
            return true;
        }

        if (! preg_match('/(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})/u', $today, $matches)) {
            return false;
        }

        $currentMins = (int) $now->format('G') * 60 + (int) $now->format('i');
        $openMins = (int) $matches[1] * 60 + (int) $matches[2];
        $closeMins = (int) $matches[3] * 60 + (int) $matches[4];

        if ($closeMins < $openMins) {
            return $currentMins >= $openMins || $currentMins < $closeMins;
        }

        return $currentMins >= $openMins && $currentMins < $closeMins;
    }

    /**
     * @return array{day: string, is_open: bool, is_24h: bool, label: string}
     */
    public function todayStatus(?DateTimeInterface $now = null): array
    {
        $now ??= new DateTime('now', new DateTimeZone('Asia/Jakarta'));
        $dayName = $now->format('l');

        if ($this->is24Hours($dayName)) {
            return ['day' => $dayName, 'is_open' => true, 'is_24h' => true, 'label' => 'Open 24 hours'];
        }

        if ($this->isOpenNow($now)) {
            return ['day' => $dayName, 'is_open' => true, 'is_24h' => false, 'label' => 'Open now'];
        }

        return ['day' => $dayName, 'is_open' => false, 'is_24h' => false, 'label' => 'Closed'];
    }

    /**
     * Serializes the model with legacy BiteMap API compatibility and relational keys.
     *
     * @return array<string, mixed>
     */
    public function toLegacyApiArray(): array
    {
        $data = [
            'id' => $this->slug,
            'db_id' => $this->id,
            'slug' => $this->slug,
            'atlas_stop_order' => $this->atlas_stop_order,
            'atlas_stop_code' => $this->atlasStopCode(),
            'name' => $this->name,
            'category' => $this->category,
            'cuisine' => $this->cuisine,
            'rating' => $this->rating,
            'distance' => $this->distance,
            'description' => $this->description,
            'location' => $this->location,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'phone' => $this->phone,
            'website' => $this->website,
            'external_menu_url' => $this->external_menu_url,
            'hero_image' => $this->hero_image,
            'hours' => $this->hours ?? [],
            'open_now' => $this->isOpenNow(),
            'reservation_enabled' => (bool) $this->reservation_enabled,
            'gallery' => $this->gallery ?? [],
            'menu' => $this->menu ?? [],
        ];

        if ($this->maps_url !== null) {
            $data['maps_url'] = $this->maps_url;
        }
        if ($this->instagram_url !== null) {
            $data['instagram_url'] = $this->instagram_url;
        }
        if (! empty($this->external_links)) {
            $data['external_links'] = $this->external_links;
        }

        return $data;
    }

    private function buildSearchHaystack(): string
    {
        $menuParts = [];
        foreach ($this->menu ?? [] as $categoryGroup) {
            $menuParts[] = (string) ($categoryGroup['category'] ?? '');
            foreach ($categoryGroup['items'] ?? [] as $item) {
                if (is_array($item) && isset($item['name'])) {
                    $menuParts[] = (string) $item['name'];
                }
            }
        }

        return strtolower(implode(' ', [
            $this->name,
            $this->category,
            (string) $this->cuisine,
            (string) $this->description,
            $this->location,
            implode(' ', $menuParts),
        ]));
    }

    private static function extractLeadingFloat(mixed $value, float $default): float
    {
        if ($value === null || $value === '') {
            return $default;
        }

        if (is_numeric($value)) {
            return (float) $value;
        }

        if (preg_match('/(\d+(?:\.\d+)?)/', (string) $value, $matches)) {
            return (float) $matches[1];
        }

        return $default;
    }
}
