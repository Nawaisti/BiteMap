<?php

namespace App\Models;

use DateTime;
use DateTimeImmutable;
use DateTimeInterface;
use DateTimeZone;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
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
        'image',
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

    public function reservations(): HasMany
    {
        return $this->hasMany(Reservation::class, 'restaurant_id');
    }

    public function staffUsers(): HasMany
    {
        return $this->hasMany(User::class, 'restaurant_id');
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
    public static function filterForDiscovery(array $params = [], ?int $scopedRestaurantId = null): Collection
    {
        $query = trim((string) ($params['q'] ?? ''));
        $category = trim((string) ($params['category'] ?? ''));
        $cuisine = trim((string) ($params['cuisine'] ?? ''));
        $minRating = self::extractLeadingFloat($params['rating'] ?? null, 0.0);
        $maxDistance = self::extractLeadingFloat($params['distance'] ?? null, 999.0);
        $openNow = filter_var($params['open_now'] ?? false, FILTER_VALIDATE_BOOLEAN);
        $sort = trim((string) ($params['sort'] ?? 'Recommended')) ?: 'Recommended';

        $baseQuery = self::orderedForAtlas();
        if ($scopedRestaurantId !== null) {
            $baseQuery->where('id', $scopedRestaurantId);
        }

        $filtered = $baseQuery->get()->filter(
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
            preg_match('/24\s*(?:jam|hours?|h\b)/i', $today) ||
            preg_match('/^00:00\s*[–—-]\s*24:00$/u', trim($today))
        );
    }

    /**
     * Validates whether this restaurant accepts a reservation on the given date (Y-m-d)
     * and time (HH:MM) in the Asia/Jakarta timezone.
     *
     * @return array{accepted: bool, code: ?string, field: ?string, message: ?string}
     */
    public function acceptsReservationAt(
        string $date,
        string $time,
        ?DateTimeInterface $now = null,
        int $minLeadMinutes = 30
    ): array {
        if (! $this->reservation_enabled) {
            return [
                'accepted' => false,
                'code' => 'RESERVATIONS_DISABLED',
                'field' => 'restaurant_id',
                'message' => "Online reservations are currently unavailable for {$this->name}.",
            ];
        }

        $tz = new DateTimeZone('Asia/Jakarta');
        $cleanDate = trim($date);
        $cleanTime = trim($time);

        if (! preg_match('/^\d{4}-\d{2}-\d{2}$/', $cleanDate)) {
            return [
                'accepted' => false,
                'code' => 'INVALID_DATE',
                'field' => 'date',
                'message' => 'Please provide a valid calendar date in YYYY-MM-DD format.',
            ];
        }

        $parsedDate = DateTimeImmutable::createFromFormat('!Y-m-d', $cleanDate, $tz);
        $dateErrors = DateTimeImmutable::getLastErrors();
        if (
            $parsedDate === false ||
            $parsedDate->format('Y-m-d') !== $cleanDate ||
            (is_array($dateErrors) && ($dateErrors['warning_count'] > 0 || $dateErrors['error_count'] > 0))
        ) {
            return [
                'accepted' => false,
                'code' => 'INVALID_DATE',
                'field' => 'date',
                'message' => 'Please provide a valid calendar date.',
            ];
        }

        if (! preg_match('/^([01]\d|2[0-3]):([0-5]\d)$/', $cleanTime, $timeMatches)) {
            return [
                'accepted' => false,
                'code' => 'INVALID_TIME',
                'field' => 'time',
                'message' => 'Please provide a valid 24-hour time in HH:MM format.',
            ];
        }

        $requestedMins = ((int) $timeMatches[1]) * 60 + ((int) $timeMatches[2]);
        $requestedDateTime = DateTimeImmutable::createFromFormat(
            '!Y-m-d H:i:s',
            "{$cleanDate} {$cleanTime}:00",
            $tz
        );

        if ($requestedDateTime === false) {
            return [
                'accepted' => false,
                'code' => 'INVALID_TIME',
                'field' => 'time',
                'message' => 'Please provide a valid 24-hour time in HH:MM format.',
            ];
        }

        $nowJakarta = $now !== null
            ? DateTimeImmutable::createFromInterface($now)->setTimezone($tz)
            : \Illuminate\Support\Carbon::now($tz)->toDateTimeImmutable();
        $todayJakarta = $nowJakarta->format('Y-m-d');

        if ($cleanDate < $todayJakarta) {
            return [
                'accepted' => false,
                'code' => 'PAST_DATE',
                'field' => 'date',
                'message' => 'Reservation date cannot be in the past (Asia/Jakarta).',
            ];
        }

        $requestedTimestamp = $requestedDateTime->getTimestamp();
        $nowTimestamp = $nowJakarta->getTimestamp();

        if ($requestedTimestamp < $nowTimestamp) {
            return [
                'accepted' => false,
                'code' => 'PAST_TIME',
                'field' => 'time',
                'message' => 'Reservation time cannot be in the past for today (Asia/Jakarta).',
            ];
        }

        $minAllowedTimestamp = $nowTimestamp + ($minLeadMinutes * 60);
        if ($requestedTimestamp < $minAllowedTimestamp) {
            return [
                'accepted' => false,
                'code' => 'INSUFFICIENT_LEAD_TIME',
                'field' => 'time',
                'message' => "Reservations for today must be scheduled at least {$minLeadMinutes} minutes in advance (Asia/Jakarta).",
            ];
        }

        $hours = $this->hours ?? [];
        if (! is_array($hours) || empty($hours)) {
            return [
                'accepted' => false,
                'code' => 'MISSING_OPENING_HOURS',
                'field' => 'date',
                'message' => 'Restaurant operating hours are unavailable for reservation verification.',
            ];
        }

        $dayName = $parsedDate->format('l');
        $previousDayName = $parsedDate->modify('-1 day')->format('l');

        $prevSchedule = $this->parseDaySchedule(
            isset($hours[$previousDayName]) && is_string($hours[$previousDayName])
                ? $hours[$previousDayName]
                : null
        );
        $currSchedule = $this->parseDaySchedule(
            isset($hours[$dayName]) && is_string($hours[$dayName])
                ? $hours[$dayName]
                : null
        );

        // 1. Check whether previous day's overnight schedule spills into the requested early-morning time
        if (
            $prevSchedule['type'] === 'overnight' &&
            $prevSchedule['close_mins'] !== null &&
            $requestedMins < $prevSchedule['close_mins']
        ) {
            return [
                'accepted' => true,
                'code' => null,
                'field' => null,
                'message' => null,
            ];
        }

        // 2. Otherwise evaluate the requested date's own schedule
        if ($currSchedule['type'] === 'missing') {
            return [
                'accepted' => false,
                'code' => 'MISSING_OPENING_HOURS',
                'field' => 'date',
                'message' => "Operating hours are not configured for {$dayName}.",
            ];
        }

        if ($currSchedule['type'] === 'closed') {
            return [
                'accepted' => false,
                'code' => 'RESTAURANT_CLOSED_DAY',
                'field' => 'date',
                'message' => "{$this->name} is closed on {$dayName}.",
            ];
        }

        if ($currSchedule['type'] === '24h') {
            return [
                'accepted' => true,
                'code' => null,
                'field' => null,
                'message' => null,
            ];
        }

        if ($currSchedule['type'] === 'invalid') {
            return [
                'accepted' => false,
                'code' => 'INVALID_OPENING_HOURS',
                'field' => 'time',
                'message' => "Operating hours for {$dayName} could not be verified.",
            ];
        }

        $openMins = (int) $currSchedule['open_mins'];
        $closeMins = (int) $currSchedule['close_mins'];

        // For an overnight schedule starting on $dayName (e.g. Saturday 18:00 – 02:00),
        // only times from $openMins through 23:59 belong to $dayName's opening shift;
        // 00:00 – $closeMins on $dayName belongs to $previousDayName's shift (checked above).
        $inWindow = $currSchedule['type'] === 'overnight'
            ? ($requestedMins >= $openMins)
            : ($requestedMins >= $openMins && $requestedMins < $closeMins);

        if (! $inWindow) {
            return [
                'accepted' => false,
                'code' => 'OUTSIDE_OPERATING_HOURS',
                'field' => 'time',
                'message' => "Requested time {$cleanTime} is outside {$this->name}'s operating hours on {$dayName} ({$currSchedule['raw']}).",
            ];
        }

        return [
            'accepted' => true,
            'code' => null,
            'field' => null,
            'message' => null,
        ];
    }

    /**
     * Parses a single weekday's opening-hours string into a normalized structure.
     *
     * @return array{type: 'missing'|'closed'|'24h'|'normal'|'overnight'|'invalid', open_mins: ?int, close_mins: ?int, raw: string}
     */
    private function parseDaySchedule(?string $rawSchedule): array
    {
        $clean = $rawSchedule !== null ? trim($rawSchedule) : '';
        if ($clean === '') {
            return ['type' => 'missing', 'open_mins' => null, 'close_mins' => null, 'raw' => ''];
        }

        if (preg_match('/^(closed|tutup)$/i', $clean)) {
            return ['type' => 'closed', 'open_mins' => null, 'close_mins' => null, 'raw' => $clean];
        }

        if (
            preg_match('/24\s*(?:jam|hours?|h\b)/i', $clean) ||
            preg_match('/^00:00\s*[–—-]\s*24:00$/u', $clean)
        ) {
            return ['type' => '24h', 'open_mins' => 0, 'close_mins' => 1440, 'raw' => $clean];
        }

        if (! preg_match('/^(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})$/u', $clean, $m)) {
            return ['type' => 'invalid', 'open_mins' => null, 'close_mins' => null, 'raw' => $clean];
        }

        $openH = (int) $m[1];
        $openM = (int) $m[2];
        $closeH = (int) $m[3];
        $closeM = (int) $m[4];

        if (
            $openH > 23 ||
            $openM > 59 ||
            $closeH > 24 ||
            $closeM > 59 ||
            ($closeH === 24 && $closeM > 0)
        ) {
            return ['type' => 'invalid', 'open_mins' => null, 'close_mins' => null, 'raw' => $clean];
        }

        $openMins = $openH * 60 + $openM;
        $closeMins = $closeH * 60 + $closeM;

        if ($openMins === 0 && $closeMins === 1440) {
            return ['type' => '24h', 'open_mins' => 0, 'close_mins' => 1440, 'raw' => $clean];
        }

        if ($openMins === $closeMins) {
            return ['type' => 'invalid', 'open_mins' => null, 'close_mins' => null, 'raw' => $clean];
        }

        return [
            'type' => $closeMins < $openMins ? 'overnight' : 'normal',
            'open_mins' => $openMins,
            'close_mins' => $closeMins,
            'raw' => $clean,
        ];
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

    public function getImageUrlAttribute(): ?string
    {
        return $this->resolveImageUrl();
    }

    public function resolveImageUrl(): ?string
    {
        $rawImage = is_string($this->image) ? trim($this->image) : '';
        if ($rawImage !== '') {
            if (preg_match('#^(https?://|/)#i', $rawImage)) {
                return $rawImage;
            }

            $normalizedPath = ltrim($rawImage, '/');
            if (str_starts_with($normalizedPath, 'storage/')) {
                return asset($normalizedPath);
            }

            return asset('storage/' . $normalizedPath);
        }

        $rawHero = is_string($this->hero_image) ? trim($this->hero_image) : '';
        if ($rawHero === '') {
            return null;
        }

        if (preg_match('#^https?://#i', $rawHero)) {
            return $rawHero;
        }

        if (str_starts_with(ltrim($rawHero, '/'), 'storage/')) {
            return asset(ltrim($rawHero, '/'));
        }

        $frontendHome = trim((string) config('bitemap.frontend_home_url', ''));
        if ($frontendHome !== '') {
            $cleanBase = preg_replace('/[?#].*$/', '', $frontendHome);
            $cleanBase = preg_replace('#/index\.(?:php|html)$#i', '', (string) $cleanBase);

            return rtrim((string) $cleanBase, '/') . '/' . ltrim($rawHero, '/');
        }

        return url('/../' . ltrim($rawHero, '/'));
    }

    /**
     * Serializes the model with legacy BiteMap API compatibility and relational keys.
     *
     * @return array<string, mixed>
     */
    public function toLegacyApiArray(): array
    {
        $imageUrl = $this->image_url;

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
            'image' => $this->image,
            'image_url' => $imageUrl,
            'cover_image' => $imageUrl,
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
