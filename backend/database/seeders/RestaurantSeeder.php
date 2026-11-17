<?php

namespace Database\Seeders;

use App\Models\Restaurant;
use Illuminate\Database\Seeder;
use RuntimeException;

class RestaurantSeeder extends Seeder
{
    /**
     * Seed the canonical BiteMap Malang culinary spots idempotently.
     */
    public function run(): void
    {
        $canonicalPath = base_path('../data/restaurants.php');
        if (! is_file($canonicalPath)) {
            throw new RuntimeException("Canonical restaurant dataset not found at: {$canonicalPath}");
        }

        $legacyItems = require $canonicalPath;
        if (! is_array($legacyItems) || empty($legacyItems)) {
            throw new RuntimeException('Canonical restaurant dataset did not return a valid restaurant list.');
        }

        usort(
            $legacyItems,
            static fn ($a, $b): int => $a->getAtlasStopNumber() <=> $b->getAtlasStopNumber()
        );

        foreach ($legacyItems as $legacyRestaurant) {
            $raw = $legacyRestaurant->toArray();

            Restaurant::updateOrCreate(
                ['slug' => $raw['id']],
                [
                    'atlas_stop_order' => $legacyRestaurant->getAtlasStopNumber(),
                    'name' => $raw['name'],
                    'category' => $raw['category'],
                    'cuisine' => $raw['cuisine'] ?? null,
                    'rating' => $raw['rating'] ?? null,
                    'distance' => $raw['distance'] ?? null,
                    'description' => $raw['description'] ?? null,
                    'location' => $raw['location'],
                    'latitude' => $raw['latitude'],
                    'longitude' => $raw['longitude'],
                    'phone' => $raw['phone'] ?? null,
                    'website' => $raw['website'] ?? null,
                    'external_menu_url' => $raw['external_menu_url'] ?? null,
                    'maps_url' => $raw['maps_url'] ?? null,
                    'instagram_url' => $raw['instagram_url'] ?? null,
                    'hero_image' => $raw['hero_image'] ?? null,
                    'reservation_enabled' => (bool) ($raw['reservation_enabled'] ?? false),
                    'hours' => $raw['hours'] ?? [],
                    'gallery' => $raw['gallery'] ?? [],
                    'menu' => $raw['menu'] ?? [],
                    'external_links' => $raw['external_links'] ?? [],
                ]
            );
        }
    }
}
