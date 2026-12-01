<?php

namespace Tests\Feature;

use App\Models\Restaurant;
use App\Models\User;
use Database\Seeders\RestaurantSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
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
            'hero_image', 'image', 'reservation_enabled', 'hours', 'gallery', 'menu', 'external_links',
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

        // Delete
        $this->delete(route('restaurants.destroy', $created))
            ->assertRedirect(route('restaurants.index'))
            ->assertSessionHas('success');

        $this->assertDatabaseMissing('restaurants', ['slug' => 'bakso-president-malang']);
    }

    public function test_admin_can_upload_valid_restaurant_image_and_display_in_blade_and_api(): void
    {
        Storage::fake('public');
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        $file = $this->makeFakeImage('rawon-nguling.png', 512);

        $this->post(route('restaurants.store'), [
            'name' => 'Rawon Nguling Klojen',
            'category' => 'Indonesian Food',
            'cuisine' => 'East Javanese • Rawon',
            'location' => 'Jl. Zainul Arifin No. 62, Klojen, Kota Malang',
            'latitude' => '-7.9770000',
            'longitude' => '112.6330000',
            'reservation_enabled' => '0',
            'image' => $file,
        ])
            ->assertRedirect(route('restaurants.index'))
            ->assertSessionHas('success');

        $restaurant = Restaurant::findByIdentifier('rawon-nguling-klojen');
        $this->assertNotNull($restaurant);
        $this->assertNotNull($restaurant->image);
        $this->assertStringStartsWith('restaurants/', $restaurant->image);

        Storage::disk('public')->assertExists($restaurant->image);

        $expectedPublicUrl = asset('storage/' . $restaurant->image);
        $this->assertSame($expectedPublicUrl, $restaurant->image_url);

        $this->get(route('restaurants.show', $restaurant))
            ->assertStatus(200)
            ->assertSee($expectedPublicUrl, false)
            ->assertSee($restaurant->name);

        $this->get(route('restaurants.index'))
            ->assertStatus(200)
            ->assertSee($expectedPublicUrl, false);

        $this->get(route('restaurants.edit', $restaurant))
            ->assertStatus(200)
            ->assertSee($expectedPublicUrl, false);

        $this->getJson('/api/restaurants/' . $restaurant->slug)
            ->assertStatus(200)
            ->assertJsonPath('data.image', $restaurant->image)
            ->assertJsonPath('data.image_url', $expectedPublicUrl)
            ->assertJsonPath('data.cover_image', $expectedPublicUrl);
    }

    public function test_restaurant_upload_rejects_non_image_file_with_indonesian_validation_error(): void
    {
        Storage::fake('public');
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        $pdfFile = UploadedFile::fake()->create('daftar-menu.pdf', 120, 'application/pdf');

        $response = $this->from(route('restaurants.create'))
            ->post(route('restaurants.store'), [
                'name' => 'Resto Gagal Non Gambar',
                'category' => 'Indonesian Food',
                'location' => 'Jl. Bandung No. 10, Klojen, Kota Malang',
                'latitude' => '-7.9610000',
                'longitude' => '112.6230000',
                'image' => $pdfFile,
            ]);

        $response->assertRedirect(route('restaurants.create'))
            ->assertSessionHasErrors(['image']);

        $errors = session('errors');
        $this->assertNotNull($errors);
        $this->assertStringContainsString('gambar', strtolower($errors->first('image')));

        $this->assertDatabaseMissing('restaurants', ['slug' => 'resto-gagal-non-gambar']);
        $this->assertSame([], Storage::disk('public')->allFiles('restaurants'));
    }

    public function test_restaurant_upload_rejects_image_exceeding_2048_kb(): void
    {
        Storage::fake('public');
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        $oversizedImage = $this->makeFakeImage('foto-terlalu-besar.jpg', 3000);

        $response = $this->from(route('restaurants.create'))
            ->post(route('restaurants.store'), [
                'name' => 'Resto Gambar Kebesaran',
                'category' => 'Cafe & Coffee',
                'location' => 'Jl. Besar Ijen No. 12, Klojen, Kota Malang',
                'latitude' => '-7.9700000',
                'longitude' => '112.6250000',
                'image' => $oversizedImage,
            ]);

        $response->assertRedirect(route('restaurants.create'))
            ->assertSessionHasErrors(['image']);

        $errors = session('errors');
        $this->assertNotNull($errors);
        $this->assertStringContainsString('2 MB', $errors->first('image'));

        $this->assertDatabaseMissing('restaurants', ['slug' => 'resto-gambar-kebesaran']);
        $this->assertSame([], Storage::disk('public')->allFiles('restaurants'));
    }

    public function test_updating_restaurant_image_deletes_old_file_and_destroy_cleans_storage(): void
    {
        Storage::fake('public');
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        $firstImage = $this->makeFakeImage('cover-pertama.png', 400);
        $this->post(route('restaurants.store'), [
            'name' => 'Kopi Ijen Klasik',
            'category' => 'Cafe & Coffee',
            'location' => 'Jl. Besar Ijen No. 50, Klojen, Kota Malang',
            'latitude' => '-7.9710000',
            'longitude' => '112.6240000',
            'image' => $firstImage,
        ])->assertRedirect(route('restaurants.index'));

        $restaurant = Restaurant::findByIdentifier('kopi-ijen-klasik');
        $this->assertNotNull($restaurant);
        $oldPath = (string) $restaurant->image;
        Storage::disk('public')->assertExists($oldPath);

        // Update metadata without uploading a new file -> preserves existing stored image
        $this->put(route('restaurants.update', $restaurant), [
            'name' => 'Kopi Ijen Klasik Updated',
            'slug' => 'kopi-ijen-klasik',
            'category' => 'Cafe & Coffee',
            'location' => 'Jl. Besar Ijen No. 50, Klojen, Kota Malang',
            'latitude' => '-7.9710000',
            'longitude' => '112.6240000',
        ])->assertRedirect(route('restaurants.index'));

        $restaurant->refresh();
        $this->assertSame($oldPath, $restaurant->image);
        Storage::disk('public')->assertExists($oldPath);

        // Update with replacement image -> stores new file and removes old file
        $secondImage = $this->makeFakeImage('cover-kedua.jpg', 600);
        $this->put(route('restaurants.update', $restaurant), [
            'name' => 'Kopi Ijen Klasik Updated',
            'slug' => 'kopi-ijen-klasik',
            'category' => 'Cafe & Coffee',
            'location' => 'Jl. Besar Ijen No. 50, Klojen, Kota Malang',
            'latitude' => '-7.9710000',
            'longitude' => '112.6240000',
            'image' => $secondImage,
        ])->assertRedirect(route('restaurants.index'));

        $restaurant->refresh();
        $newPath = (string) $restaurant->image;
        $this->assertNotSame($oldPath, $newPath);
        $this->assertStringStartsWith('restaurants/', $newPath);
        Storage::disk('public')->assertExists($newPath);
        Storage::disk('public')->assertMissing($oldPath);

        // Delete restaurant -> removes current uploaded image from storage
        $this->delete(route('restaurants.destroy', $restaurant))
            ->assertRedirect(route('restaurants.index'));

        $this->assertDatabaseMissing('restaurants', ['id' => $restaurant->id]);
        Storage::disk('public')->assertMissing($newPath);
    }

    private function makeFakeImage(string $filename, int $kilobytes): UploadedFile
    {
        if (function_exists('imagecreatetruecolor')) {
            return UploadedFile::fake()->image($filename, 640, 480)->size($kilobytes);
        }

        $ext = strtolower((string) pathinfo($filename, PATHINFO_EXTENSION));
        if (in_array($ext, ['jpg', 'jpeg'], true)) {
            $jpegBinary = (string) base64_decode(
                '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA='
            );

            return UploadedFile::fake()
                ->createWithContent($filename, $jpegBinary)
                ->size($kilobytes)
                ->mimeType('image/jpeg');
        }

        $pngBinary = (string) base64_decode(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
        );

        return UploadedFile::fake()
            ->createWithContent($filename, $pngBinary)
            ->size($kilobytes)
            ->mimeType('image/png');
    }
}
