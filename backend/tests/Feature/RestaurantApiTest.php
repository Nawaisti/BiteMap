<?php

namespace Tests\Feature;

use App\Models\Restaurant;
use App\Models\User;
use Database\Seeders\RestaurantSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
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
            ->assertJsonPath('data.2.id', 'burger-king-ijen-besar-malang')
            ->assertJsonMissingPath('quests');

        // Blank ?id= falls back to collection
        $this->getJson('/api/restaurants?id=%20')
            ->assertStatus(200)
            ->assertJsonPath('count', 3);

        // Collection filtering, sorting, empty query & 503 outage test
        $this->getJson('/api/restaurants?q=Ramen')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.name', 'Okiru Ramen');

        $this->getJson('/api/restaurants?category=Fast+Food')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.id', 'burger-king-ijen-besar-malang');

        $this->getJson('/api/restaurants?rating=4.7&sort=Rating')
            ->assertStatus(200)
            ->assertJsonPath('count', 2)
            ->assertJsonPath('data.0.id', 'okiru-ramen')
            ->assertJsonPath('data.1.id', 'dialogi-signature-malang');

        $this->getJson('/api/restaurants?q=zzzzzz')
            ->assertStatus(200)
            ->assertJsonPath('count', 0)
            ->assertJsonPath('data', []);

        $this->getJson('/api/restaurants?simulate_error=1')
            ->assertStatus(503)
            ->assertJsonPath('code', 'SERVICE_TEMPORARILY_UNAVAILABLE');
    }

    public function test_api_supports_query_string_and_route_single_restaurant_lookups(): void
    {
        $this->seed(RestaurantSeeder::class);

        $routeResponse = $this->getJson('/api/restaurants/okiru-ramen')
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.id', 'okiru-ramen')
            ->assertJsonPath('data.slug', 'okiru-ramen');

        $querySlugResponse = $this->getJson('/api/restaurants?id=okiru-ramen')
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.id', 'okiru-ramen')
            ->assertJsonPath('data.slug', 'okiru-ramen');

        $this->assertSame($routeResponse->json('data'), $querySlugResponse->json('data'));

        $dbId = Restaurant::findByIdentifier('okiru-ramen')->id;
        $this->getJson("/api/restaurants/{$dbId}")
            ->assertStatus(200)
            ->assertJsonPath('data.slug', 'okiru-ramen');

        $this->getJson("/api/restaurants?id={$dbId}")
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.id', 'okiru-ramen')
            ->assertJsonPath('data.db_id', $dbId);

        // Unknown route & query identifiers return standardized 404 structure
        $this->getJson('/api/restaurants/non-existent-spot')
            ->assertStatus(404)
            ->assertJsonStructure(['status', 'code', 'message', 'timestamp'])
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'RESTAURANT_NOT_FOUND');

        $this->getJson('/api/restaurants?id=non-existent-spot')
            ->assertStatus(404)
            ->assertJsonStructure(['status', 'code', 'message', 'timestamp'])
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'RESTAURANT_NOT_FOUND');
    }

    public function test_api_autocomplete_returns_all_legacy_malang_location_fields(): void
    {
        $response = $this->getJson('/api/restaurants?autocomplete=Bandung');

        $response->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('source', 'BiteMap Location Autocomplete API')
            ->assertJsonPath('count', 1)
            ->assertJsonStructure([
                'status',
                'source',
                'count',
                'results' => [
                    [
                        'id',
                        'name',
                        'label',
                        'formatted',
                        'address_line1',
                        'address_line2',
                        'city',
                        'state',
                        'postcode',
                        'lat',
                        'lon',
                    ],
                ],
            ])
            ->assertJsonPath('results.0.id', 'loc-bandung-street')
            ->assertJsonPath('results.0.postcode', '65113');

        // Secondary address fields (address_line1 / address_line2) are also searchable
        $this->getJson('/api/restaurants?autocomplete=Penanggungan')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('results.0.id', 'loc-bandung-street');
    }

    public function test_api_supports_post_put_patch_delete_and_validation_status_codes(): void
    {
        $this->seed(RestaurantSeeder::class);

        // Unauthenticated requests to mutations are rejected with 401 before validation
        $this->postJson('/api/restaurants', ['name' => 'Unauthorized'])
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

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

    public function test_cors_preflight_and_actual_headers_respect_configured_origins(): void
    {
        $this->seed(RestaurantSeeder::class);

        $preflight = $this->withHeaders([
            'Origin' => 'http://localhost:3000',
            'Access-Control-Request-Method' => 'POST',
            'Access-Control-Request-Headers' => 'Authorization, Content-Type',
        ])->options('/api/restaurants');

        $this->assertTrue(in_array($preflight->getStatusCode(), [200, 204], true));
        $preflight->assertHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
        $preflight->assertHeader('Access-Control-Allow-Credentials', 'true');

        $actual = $this->withHeaders([
            'Origin' => 'http://localhost:5173',
        ])->getJson('/api/restaurants');

        $actual->assertStatus(200)
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:5173')
            ->assertHeader('Access-Control-Allow-Credentials', 'true');

        $exposed = strtolower((string) $actual->headers->get('Access-Control-Expose-Headers', ''));
        $this->assertStringContainsString('authorization', $exposed);

        $untrustedPreflight = $this->withHeaders([
            'Origin' => 'https://untrusted.example',
            'Access-Control-Request-Method' => 'POST',
            'Access-Control-Request-Headers' => 'Authorization, Content-Type',
        ])->options('/api/restaurants');

        $untrustedPreflight->assertHeaderMissing('Access-Control-Allow-Origin');

        $this->withHeaders([
            'Origin' => 'https://untrusted.example',
        ])->getJson('/api/restaurants')
            ->assertStatus(200)
            ->assertHeaderMissing('Access-Control-Allow-Origin');
    }

    public function test_jwt_bearer_authentication_supports_full_crud_and_formdata_image_upload_without_csrf(): void
    {
        Storage::fake('public');
        $this->seed(RestaurantSeeder::class);

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $this->assertNotNull($okiru);

        $admin = User::factory()->admin()->create([
            'email' => 'api-admin@bitemap.test',
            'password' => Hash::make('SecretPass123!'),
        ]);
        $staff = User::factory()->staff($okiru)->create([
            'email' => 'api-staff@bitemap.test',
            'password' => Hash::make('SecretPass123!'),
        ]);
        $customer = User::factory()->customer()->create([
            'email' => 'api-customer@bitemap.test',
            'password' => Hash::make('SecretPass123!'),
        ]);

        // Acquire stateless JWT tokens for each role
        $adminToken = (string) $this->postJson('/api/jwt/login', [
            'email' => $admin->email,
            'password' => 'SecretPass123!',
        ])->assertStatus(200)->json('access_token');

        $staffToken = (string) $this->postJson('/api/jwt/login', [
            'email' => $staff->email,
            'password' => 'SecretPass123!',
        ])->assertStatus(200)->json('access_token');

        $customerToken = (string) $this->postJson('/api/jwt/login', [
            'email' => $customer->email,
            'password' => 'SecretPass123!',
        ])->assertStatus(200)->json('access_token');

        // Unauthenticated mutation without Bearer or cookie is rejected cleanly
        $this->post('/api/restaurants', ['name' => 'No Auth'], ['Accept' => 'application/json'])
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        // Customer JWT lacks policy permission for restaurant mutations -> 403
        $this->post('/api/restaurants', [
            'name' => 'Customer Unauthorized Spot',
            'category' => 'Cafe & Coffee',
            'location' => 'Jl. Bandung No. 1, Malang',
            'latitude' => -7.961,
            'longitude' => 112.622,
        ], [
            'Authorization' => 'Bearer ' . $customerToken,
            'Accept' => 'application/json',
        ])->assertStatus(403);

        // Staff JWT cannot create, delete, or edit another restaurant, but CAN patch own assigned restaurant
        $this->post('/api/restaurants', [
            'name' => 'Staff Unauthorized Create',
            'category' => 'Cafe & Coffee',
            'location' => 'Jl. Bandung No. 2, Malang',
            'latitude' => -7.961,
            'longitude' => 112.622,
        ], [
            'Authorization' => 'Bearer ' . $staffToken,
            'Accept' => 'application/json',
        ])->assertStatus(403);

        $this->patchJson('/api/restaurants/dialogi-signature-malang', [
            'cuisine' => 'Unauthorized Cross Edit',
        ], [
            'Authorization' => 'Bearer ' . $staffToken,
        ])->assertStatus(403);

        $this->patchJson('/api/restaurants/okiru-ramen', [
            'cuisine' => 'Authentic Halal Ramen',
        ], [
            'Authorization' => 'Bearer ' . $staffToken,
        ])->assertStatus(200)
            ->assertJsonPath('data.cuisine', 'Authentic Halal Ramen');

        $this->deleteJson('/api/restaurants/okiru-ramen', [], [
            'Authorization' => 'Bearer ' . $staffToken,
        ])->assertStatus(403);

        // Admin JWT Bearer POST multipart FormData upload (stateless, no session cookie or CSRF token)
        $firstImage = $this->makeFakeImage('kopi-cors-awal.jpg', 240);
        $createResponse = $this->post('/api/restaurants', [
            'name' => 'Kopi Nusantara API',
            'slug' => 'kopi-nusantara-api',
            'category' => 'Cafe & Coffee',
            'cuisine' => 'Single Origin Manual Brew',
            'rating' => 4.8,
            'distance' => 1.4,
            'description' => 'Kafe spesialti pengujian integrasi REST API dan CORS.',
            'location' => 'Jl. Bandung No. 99, Klojen, Kota Malang',
            'latitude' => -7.9618,
            'longitude' => 112.6238,
            'reservation_enabled' => 'true',
            'image' => $firstImage,
        ], [
            'Authorization' => 'Bearer ' . $adminToken,
            'Accept' => 'application/json',
        ]);

        $createResponse->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.slug', 'kopi-nusantara-api')
            ->assertJsonPath('data.reservation_enabled', true);

        $firstPath = (string) $createResponse->json('data.image');
        $this->assertStringStartsWith('restaurants/', $firstPath);
        Storage::disk('public')->assertExists($firstPath);

        // GET verifies persisted record appears in public catalog response
        $listResponse = $this->getJson('/api/restaurants?q=Nusantara');
        $listResponse->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.slug', 'kopi-nusantara-api')
            ->assertJsonPath('data.0.image', $firstPath);

        // Admin JWT Bearer POST + _method=PUT replacement FormData image upload
        $secondImage = $this->makeFakeImage('kopi-cors-baru.png', 180);
        $updateResponse = $this->post('/api/restaurants/kopi-nusantara-api', [
            '_method' => 'PUT',
            'name' => 'Kopi Nusantara API Reborn',
            'slug' => 'kopi-nusantara-api',
            'category' => 'Cafe & Coffee',
            'cuisine' => 'Roastery & Artisan Pastry',
            'rating' => 4.9,
            'distance' => 1.2,
            'location' => 'Jl. Besar Ijen No. 77, Klojen, Kota Malang',
            'latitude' => -7.9712,
            'longitude' => 112.6248,
            'reservation_enabled' => 'false',
            'image' => $secondImage,
        ], [
            'Authorization' => 'Bearer ' . $adminToken,
            'Accept' => 'application/json',
        ]);

        $updateResponse->assertStatus(200)
            ->assertJsonPath('data.name', 'Kopi Nusantara API Reborn')
            ->assertJsonPath('data.reservation_enabled', false);

        $secondPath = (string) $updateResponse->json('data.image');
        $this->assertNotSame($firstPath, $secondPath);
        $this->assertStringStartsWith('restaurants/', $secondPath);
        Storage::disk('public')->assertExists($secondPath);
        Storage::disk('public')->assertMissing($firstPath);

        // Admin JWT Bearer DELETE removes record and cleans up uploaded image
        $this->deleteJson('/api/restaurants/kopi-nusantara-api', [], [
            'Authorization' => 'Bearer ' . $adminToken,
        ])->assertStatus(200)
            ->assertJsonPath('deleted_slug', 'kopi-nusantara-api');

        $this->assertDatabaseMissing('restaurants', ['slug' => 'kopi-nusantara-api']);
        Storage::disk('public')->assertMissing($secondPath);

        // Security guard: malformed/invalid Bearer token NEVER falls back to active web session cookie (CSRF protection)
        $this->actingAs($admin);
        $this->postJson('/api/restaurants', [
            'name' => 'CSRF Bypass Attempt',
            'category' => 'Cafe & Coffee',
            'location' => 'Jl. Bandung No. 1, Malang',
            'latitude' => -7.961,
            'longitude' => 112.622,
        ], [
            'Authorization' => 'Bearer invalid.malformed.jwt',
        ])->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');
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
