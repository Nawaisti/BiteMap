<?php

namespace Tests\Feature;

use App\Models\Restaurant;
use Database\Seeders\RestaurantSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RestaurantApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_api_lists_filters_and_shows_canonical_restaurants(): void
    {
        $this->seed(RestaurantSeeder::class);

        $listResponse = $this->getJson('/api/restaurants');
        $listResponse->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('count', 3)
            ->assertJsonPath('data.0.id', 'okiru-ramen')
            ->assertJsonPath('data.1.id', 'dialogi-signature-malang')
            ->assertJsonPath('data.2.id', 'burger-king-ijen-besar-malang');

        // Filtered query & autocomplete & 503 outage test
        $this->getJson('/api/restaurants?q=Ramen')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.name', 'Okiru Ramen');

        $this->getJson('/api/restaurants?autocomplete=Bandung')
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('count', 1);

        $this->getJson('/api/restaurants?simulate_error=1')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SERVICE_TEMPORARILY_UNAVAILABLE');

        // Show by canonical slug and by numeric DB ID
        $this->getJson('/api/restaurants/okiru-ramen')
            ->assertStatus(200)
            ->assertJsonPath('data.id', 'okiru-ramen');

        $dbId = Restaurant::findByIdentifier('okiru-ramen')->id;
        $this->getJson("/api/restaurants/{$dbId}")
            ->assertStatus(200)
            ->assertJsonPath('data.slug', 'okiru-ramen');

        // Missing record returns 404
        $this->getJson('/api/restaurants/non-existent-spot')
            ->assertStatus(404)
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'RESTAURANT_NOT_FOUND');
    }

    public function test_api_supports_post_put_patch_delete_and_validation_status_codes(): void
    {
        $this->seed(RestaurantSeeder::class);

        // Validation failure (422) — invalid fields + duplicate canonical slug
        $this->postJson('/api/restaurants', [
            'slug' => 'okiru-ramen',
            'name' => '',
            'latitude' => 120,
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['slug', 'name', 'category', 'location', 'latitude', 'longitude']);

        // POST -> 201 Created
        $createResponse = $this->postJson('/api/restaurants', [
            'name' => 'Warung Subuh Klojen',
            'category' => 'Indonesian Food',
            'cuisine' => 'Javanese Home Cooking',
            'rating' => 4.5,
            'distance' => 1.2,
            'location' => 'Jl. Bandung No. 12, Klojen, Kota Malang',
            'latitude' => -7.9612,
            'longitude' => 112.6231,
            'reservation_enabled' => false,
            'hours' => ['Monday' => '06:00 – 15:00'],
        ]);

        $createResponse->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.slug', 'warung-subuh-klojen');

        // PUT -> 200 OK
        $this->putJson('/api/restaurants/warung-subuh-klojen', [
            'slug' => 'warung-subuh-klojen',
            'name' => 'Warung Pagi Klojen',
            'category' => 'Indonesian Food',
            'cuisine' => 'Javanese Breakfast',
            'rating' => 4.6,
            'distance' => 1.1,
            'location' => 'Jl. Bandung No. 14, Klojen, Kota Malang',
            'latitude' => -7.9613,
            'longitude' => 112.6232,
            'reservation_enabled' => true,
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.name', 'Warung Pagi Klojen')
            ->assertJsonPath('data.reservation_enabled', true);

        // PATCH partial update -> 200 OK (preserves existing reservation_enabled & required columns)
        $this->patchJson('/api/restaurants/warung-subuh-klojen', [
            'rating' => 4.9,
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.rating', 4.9)
            ->assertJsonPath('data.reservation_enabled', true);

        // PUT / DELETE on missing record -> 404 Not Found
        $this->putJson('/api/restaurants/does-not-exist', ['name' => 'X'])
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESTAURANT_NOT_FOUND');

        $this->deleteJson('/api/restaurants/does-not-exist')
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESTAURANT_NOT_FOUND');

        // DELETE -> 200 OK
        $this->deleteJson('/api/restaurants/warung-subuh-klojen')
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('deleted_slug', 'warung-subuh-klojen');

        $this->assertDatabaseMissing('restaurants', ['slug' => 'warung-subuh-klojen']);
    }
}
