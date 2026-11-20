<?php

namespace Tests\Feature;

use App\Models\Restaurant;
use App\Models\User;
use Database\Seeders\RestaurantSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class RestaurantCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_restaurants_table_has_expected_columns(): void
    {
        $this->assertTrue(Schema::hasTable('restaurants'));

        foreach ([
            'id', 'slug', 'atlas_stop_order', 'name', 'category', 'cuisine',
            'rating', 'distance', 'description', 'location', 'latitude', 'longitude',
            'phone', 'website', 'external_menu_url', 'maps_url', 'instagram_url',
            'hero_image', 'reservation_enabled', 'hours', 'gallery', 'menu', 'external_links',
        ] as $column) {
            $this->assertTrue(Schema::hasColumn('restaurants', $column), "Missing column: {$column}");
        }
    }

    public function test_seeder_imports_canonical_records_in_stop_order_and_is_idempotent(): void
    {
        $this->seed(RestaurantSeeder::class);
        $this->seed(RestaurantSeeder::class);

        $this->assertDatabaseCount('restaurants', 3);

        $orderedSlugs = Restaurant::orderedForAtlas()->pluck('slug')->all();
        $this->assertSame([
            'okiru-ramen',
            'dialogi-signature-malang',
            'burger-king-ijen-besar-malang',
        ], $orderedSlugs);

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $this->assertNotNull($okiru);
        $this->assertSame('Okiru Ramen', $okiru->name);
        $this->assertStringContainsString('Jl. Bandung No. 5', $okiru->location);
        $this->assertTrue($okiru->reservation_enabled);
        $this->assertGreaterThanOrEqual(6, count($okiru->gallery ?? []));
        $this->assertGreaterThanOrEqual(10, count($okiru->menu ?? []));
    }

    public function test_blade_crud_lifecycle_and_validation_work_correctly(): void
    {
        $this->seed(RestaurantSeeder::class);

        // Unauthenticated visitor to Blade CRUD is redirected to login cleanly
        $this->get(route('restaurants.index'))
            ->assertRedirect(route('login'));

        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        // Index
        $this->get(route('restaurants.index'))
            ->assertStatus(200)
            ->assertSee('Okiru Ramen')
            ->assertSee('STOP 01')
            ->assertSee('STOP 02')
            ->assertSee('STOP 03');

        // Create view
        $this->get(route('restaurants.create'))
            ->assertStatus(200)
            ->assertSee('Create Restaurant');

        // Validation failure (missing required fields + invalid JSON)
        $this->from(route('restaurants.create'))
            ->post(route('restaurants.store'), [
                'name' => '',
                'category' => '',
                'location' => '',
                'latitude' => 999,
                'longitude' => 112.6,
                'hours_json' => '{invalid-json',
            ])
            ->assertRedirect(route('restaurants.create'))
            ->assertSessionHasErrors(['name', 'category', 'location', 'latitude', 'hours']);

        // Store valid restaurant (with auto-slug)
        $this->post(route('restaurants.store'), [
            'name' => 'Bakso President Malang',
            'category' => 'Indonesian Food',
            'cuisine' => 'Meatballs • East Javanese',
            'rating' => '4.6',
            'distance' => '1.9',
            'location' => 'Jl. Batanghari No. 5, Klojen, Kota Malang',
            'latitude' => '-7.9631000',
            'longitude' => '112.6368000',
            'reservation_enabled' => '0',
            'hours_json' => '{"Monday":"10:00 – 21:30"}',
            'gallery_json' => '[]',
            'menu_json' => '[]',
            'external_links_json' => '[]',
        ])
            ->assertRedirect(route('restaurants.index'))
            ->assertSessionHas('success');

        $created = Restaurant::findByIdentifier('bakso-president-malang');
        $this->assertNotNull($created);
        $this->assertFalse($created->reservation_enabled);

        // Show & Edit
        $this->get(route('restaurants.show', $created))
            ->assertStatus(200)
            ->assertSee('Bakso President Malang');

        $this->get(route('restaurants.edit', $created))
            ->assertStatus(200)
            ->assertSee('Bakso President Malang');

        // Update preserving existing slug
        $this->put(route('restaurants.update', $created), [
            'name' => 'Bakso President Klojen',
            'slug' => 'bakso-president-malang',
            'category' => 'Indonesian Food',
            'cuisine' => 'Bakso Malang',
            'rating' => '4.7',
            'distance' => '1.9',
            'location' => 'Jl. Batanghari No. 5, Klojen, Kota Malang',
            'latitude' => '-7.9631000',
            'longitude' => '112.6368000',
            'reservation_enabled' => '1',
            'hours_json' => '{"Monday":"09:00 – 21:30"}',
            'gallery_json' => '[]',
            'menu_json' => '[]',
            'external_links_json' => '[]',
        ])
            ->assertRedirect(route('restaurants.index'))
            ->assertSessionHas('success');

        $created->refresh();
        $this->assertSame('Bakso President Klojen', $created->name);
        $this->assertTrue($created->reservation_enabled);

        // Destroy
        $this->delete(route('restaurants.destroy', $created))
            ->assertRedirect(route('restaurants.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseMissing('restaurants', ['slug' => 'bakso-president-malang']);
    }
}
