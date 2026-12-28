<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Http\Middleware\EnsureUserHasRole;
use App\Models\Reservation;
use App\Models\Restaurant;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\RestaurantSeeder;
use Database\Seeders\UserSeeder;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Http\Middleware\ValidateCsrfToken;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Routing\Route as RoutingRoute;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class AuthAndAuthorizationTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_can_register_as_customer_and_role_escalation_is_ignored(): void
    {
        $csrfResponse = $this->getJson('/api/auth/csrf')
            ->assertStatus(200)
            ->assertJsonStructure(['status', 'csrf_token'])
            ->assertCookie('XSRF-TOKEN');

        $initialToken = $csrfResponse->json('csrf_token');
        $this->assertNotEmpty($initialToken);

        $beforeSessionId = $this->app['session']->getId();

        // Attempt role escalation via public registration payload
        $response = $this->postJson('/api/auth/register', [
            'name' => 'Alya Customer',
            'email' => '  Alya.Customer@Example.COM ',
            'password' => 'StrongPass!123',
            'password_confirmation' => 'StrongPass!123',
            'role' => 'admin',
            'restaurant_id' => 1,
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('user.name', 'Alya Customer')
            ->assertJsonPath('user.email', 'alya.customer@example.com')
            ->assertJsonPath('user.role', 'customer')
            ->assertJsonPath('user.restaurant_id', null)
            ->assertJsonMissingPath('user.password')
            ->assertJsonMissingPath('user.remember_token');

        $afterSessionId = $this->app['session']->getId();
        $this->assertNotSame($beforeSessionId, $afterSessionId, 'Session ID must regenerate on registration');

        $user = User::query()->where('email', 'alya.customer@example.com')->first();
        $this->assertNotNull($user);
        $this->assertSame(UserRole::Customer, $user->role);
        $this->assertNull($user->restaurant_id);
        $this->assertTrue(Hash::check('StrongPass!123', $user->password));
        $this->assertNotSame('StrongPass!123', $user->password);

        // Authenticated /api/auth/me succeeds cleanly
        $this->getJson('/api/auth/me')
            ->assertStatus(200)
            ->assertJsonPath('user.email', 'alya.customer@example.com')
            ->assertJsonPath('user.role', 'customer');
    }

    public function test_registration_rejects_duplicate_email_and_invalid_inputs(): void
    {
        User::factory()->customer()->create(['email' => 'existing@example.com']);

        // Duplicate email rejected cleanly with 422
        $this->postJson('/api/auth/register', [
            'name' => 'Another User',
            'email' => 'EXISTING@example.com',
            'password' => 'StrongPass!123',
            'password_confirmation' => 'StrongPass!123',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['email']);

        // Short password & mismatched confirmation rejected with 422
        $this->postJson('/api/auth/register', [
            'name' => '',
            'email' => 'not-an-email',
            'password' => 'short',
            'password_confirmation' => 'different',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'password']);
    }

    public function test_login_regenerates_session_rejects_invalid_credentials_without_enumeration_and_logout_invalidates(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');

        $staff = User::factory()->staff($okiru)->create([
            'email' => 'staff.okiru@bitemap.local',
            'password' => Hash::make('StaffSecret!99'),
        ]);

        // Unauthenticated /api/auth/me returns consistent 401 JSON envelope
        $this->getJson('/api/auth/me')
            ->assertStatus(401)
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        // Unknown email and wrong password both return identical uniform 401 message (no account enumeration)
        $unknownResp = $this->postJson('/api/auth/login', [
            'email' => 'nobody@example.com',
            'password' => 'SomePass!123',
        ]);
        $wrongPassResp = $this->postJson('/api/auth/login', [
            'email' => 'staff.okiru@bitemap.local',
            'password' => 'WrongPassword!123',
        ]);

        $unknownResp->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_CREDENTIALS');
        $wrongPassResp->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_CREDENTIALS');
        $this->assertSame($unknownResp->json('message'), $wrongPassResp->json('message'));

        // Successful login regenerates session ID and exposes assigned restaurant slug
        $preLoginSessionId = $this->app['session']->getId();
        $preLoginCsrf = csrf_token();

        $loginResp = $this->postJson('/api/auth/login', [
            'email' => 'STAFF.OKIRU@BITEMAP.LOCAL',
            'password' => 'StaffSecret!99',
        ]);

        $loginResp->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('user.id', $staff->id)
            ->assertJsonPath('user.role', 'staff')
            ->assertJsonPath('user.restaurant_id', $okiru->id)
            ->assertJsonPath('user.restaurant_slug', 'okiru-ramen')
            ->assertJsonMissingPath('user.password')
            ->assertJsonMissingPath('user.remember_token');

        $loggedInSessionId = $this->app['session']->getId();
        $this->assertNotSame($preLoginSessionId, $loggedInSessionId, 'Session fixation protection must regenerate session ID on login');

        // Logout invalidates session and rotates CSRF token
        $logoutResp = $this->postJson('/api/auth/logout');
        $logoutResp->assertStatus(200)
            ->assertJsonPath('status', 'success');

        $postLogoutSessionId = $this->app['session']->getId();
        $postLogoutCsrf = $logoutResp->json('csrf_token');
        $this->assertNotSame($loggedInSessionId, $postLogoutSessionId, 'Session must be invalidated on logout');
        $this->assertNotSame($preLoginCsrf, $postLogoutCsrf, 'CSRF token must rotate on logout');

        // Protected identity endpoint rejects after logout
        $this->getJson('/api/auth/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED');
    }

    public function test_login_and_register_rate_limiters_enforce_thresholds(): void
    {
        for ($i = 0; $i < 10; $i++) {
            $this->postJson('/api/auth/login', [
                'email' => 'throttle@example.com',
                'password' => 'WrongPass123',
            ])->assertStatus(401);
        }

        $this->postJson('/api/auth/login', [
            'email' => 'throttle@example.com',
            'password' => 'WrongPass123',
        ])
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/auth/register', [
                'name' => '',
                'email' => 'invalid',
                'password' => '123',
            ])->assertStatus(422);
        }

        $this->postJson('/api/auth/register', [
            'name' => 'Rate Limited',
            'email' => 'ratelimited@example.com',
            'password' => 'StrongPass!123',
            'password_confirmation' => 'StrongPass!123',
        ])
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');
    }

    public function test_customer_cannot_mutate_restaurants_or_access_blade_management(): void
    {
        $this->seed(RestaurantSeeder::class);
        $customer = User::factory()->customer()->create();

        // Public discovery reads stay accessible even unauthenticated or as customer
        $this->getJson('/api/restaurants')->assertStatus(200);
        $this->getJson('/api/restaurants/okiru-ramen')->assertStatus(200);

        $this->actingAs($customer);

        // Customer cannot mutate via API (403 Forbidden)
        $this->postJson('/api/restaurants', [
            'name' => 'Customer Spot',
            'category' => 'Cafe & Coffee',
            'location' => 'Jl. Bandung',
            'latitude' => -7.96,
            'longitude' => 112.62,
        ])->assertStatus(403)->assertJsonPath('code', 'FORBIDDEN');

        $this->putJson('/api/restaurants/okiru-ramen', ['name' => 'Hacked Name', 'category' => 'Asian Food', 'location' => 'Jl. Bandung', 'latitude' => -7.96, 'longitude' => 112.62])
            ->assertStatus(403)->assertJsonPath('code', 'FORBIDDEN');

        $this->patchJson('/api/restaurants/okiru-ramen', ['rating' => 5.0])
            ->assertStatus(403)->assertJsonPath('code', 'FORBIDDEN');

        $this->deleteJson('/api/restaurants/okiru-ramen')
            ->assertStatus(403)->assertJsonPath('code', 'FORBIDDEN');

        // Customer cannot access Blade CRUD routes (403 Forbidden)
        $this->get(route('restaurants.index'))->assertStatus(403);
        $this->get(route('restaurants.show', 'okiru-ramen'))->assertStatus(403);
        $this->get(route('restaurants.create'))->assertStatus(403);
        $this->get(route('restaurants.edit', 'okiru-ramen'))->assertStatus(403);
    }

    public function test_staff_is_strictly_scoped_to_assigned_restaurant_and_cannot_create_delete_or_leak_others(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $dialoogi = Restaurant::findByIdentifier('dialogi-signature-malang');

        $staffA = User::factory()->staff($okiru)->create([
            'email' => 'staff.a@bitemap.local',
        ]);

        $this->actingAs($staffA);

        // Blade index is scoped server-side to Okiru Ramen only (Dialoogi must NOT appear)
        $this->get(route('restaurants.index'))
            ->assertStatus(200)
            ->assertSee('Okiru Ramen')
            ->assertDontSee('Dialoogi Signature');

        // Staff A can view, edit, and update Restaurant A (Blade + API)
        $this->get(route('restaurants.show', $okiru))
            ->assertStatus(200)
            ->assertSee('Okiru Ramen');

        $this->get(route('restaurants.edit', $okiru))
            ->assertStatus(200);

        $this->patchJson('/api/restaurants/okiru-ramen', [
            'cuisine' => 'Japanese • Artisan Ramen',
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.cuisine', 'Japanese • Artisan Ramen');

        $this->put(route('restaurants.update', $okiru), [
            'name' => 'Okiru Ramen Klojen',
            'slug' => 'okiru-ramen',
            'category' => $okiru->category,
            'cuisine' => 'Japanese • Artisan Ramen',
            'location' => $okiru->location,
            'latitude' => $okiru->latitude,
            'longitude' => $okiru->longitude,
            'reservation_enabled' => '1',
        ])->assertRedirect(route('restaurants.index'));

        // Staff A CANNOT view, edit, update, or delete Restaurant B (Dialoogi)
        $this->get(route('restaurants.show', $dialoogi))->assertStatus(403);
        $this->get(route('restaurants.edit', $dialoogi))->assertStatus(403);
        $this->put(route('restaurants.update', $dialoogi), [
            'name' => 'Tampered Dialoogi',
            'slug' => $dialoogi->slug,
            'category' => $dialoogi->category,
            'location' => $dialoogi->location,
            'latitude' => $dialoogi->latitude,
            'longitude' => $dialoogi->longitude,
        ])->assertStatus(403);

        // Payload / query parameter manipulation attempting to pass Okiru's ID while targeting Dialoogi must fail with 403
        $this->patchJson("/api/restaurants/dialogi-signature-malang?restaurant_id={$okiru->id}", [
            'restaurant_id' => $okiru->id,
            'name' => 'Tampered Via Payload',
        ])
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        // Staff A CANNOT create or delete even their own restaurant
        $this->get(route('restaurants.create'))->assertStatus(403);
        $this->post(route('restaurants.store'), [
            'name' => 'Unauthorized Spot',
            'category' => 'Cafe',
            'location' => 'Jl. Bandung',
            'latitude' => -7.96,
            'longitude' => 112.62,
        ])->assertStatus(403);

        $this->postJson('/api/restaurants', [
            'name' => 'Unauthorized Spot',
            'category' => 'Cafe',
            'location' => 'Jl. Bandung',
            'latitude' => -7.96,
            'longitude' => 112.62,
        ])->assertStatus(403);

        $this->deleteJson('/api/restaurants/okiru-ramen')->assertStatus(403);
        $this->delete(route('restaurants.destroy', $okiru))->assertStatus(403);
    }

    public function test_admin_has_cross_restaurant_access_across_blade_and_api(): void
    {
        $this->seed(RestaurantSeeder::class);
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        // Blade index lists all canonical restaurants
        $this->get(route('restaurants.index'))
            ->assertStatus(200)
            ->assertSee('Okiru Ramen')
            ->assertSee('Dialoogi Signature')
            ->assertSee('Burger King Ijen Besar');

        // Cross-restaurant updates succeed
        $this->patchJson('/api/restaurants/dialogi-signature-malang', [
            'rating' => 4.9,
        ])->assertStatus(200)->assertJsonPath('data.rating', 4.9);

        $this->patchJson('/api/restaurants/okiru-ramen', [
            'rating' => 4.9,
        ])->assertStatus(200)->assertJsonPath('data.rating', 4.9);
    }

    public function test_selective_stateful_middleware_configuration_and_csrf_isolation(): void
    {
        $this->seed(RestaurantSeeder::class);

        // Trigger HTTP kernel bootstrap so middleware groups are synced cleanly to router/kernel
        $this->getJson('/api/auth/csrf')->assertStatus(200);

        $routes = Route::getRoutes();
        $kernel = $this->app->make(\Illuminate\Contracts\Http\Kernel::class);
        $groups = $kernel->getMiddlewareGroups();

        // Verify api.stateful exact Laravel 13 middleware execution order
        $this->assertArrayHasKey('api.stateful', $groups);
        $this->assertSame([
            EncryptCookies::class,
            \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
            StartSession::class,
            ValidateCsrfToken::class,
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
        ], $groups['api.stateful']);

        // Auth & restaurant mutations carry api.stateful; public reads & guest reservations do NOT
        /** @var RoutingRoute $loginRoute */
        $loginRoute = $routes->getByName('api.auth.login');
        /** @var RoutingRoute $storeRestRoute */
        $storeRestRoute = $routes->getByName('api.restaurants.store');
        /** @var RoutingRoute $indexRestRoute */
        $indexRestRoute = $routes->getByName('api.restaurants.index');
        /** @var RoutingRoute $guestReserveRoute */
        $guestReserveRoute = $routes->getByName('api.reservations.store');

        $this->assertContains('api.stateful', $loginRoute->gatherMiddleware());
        $this->assertContains('api.stateful', $storeRestRoute->gatherMiddleware());
        $this->assertNotContains('api.stateful', $indexRestRoute->gatherMiddleware());
        $this->assertNotContains('api.stateful', $guestReserveRoute->gatherMiddleware());

        // Guest reservation endpoint remains stateless & functional without user authentication or CSRF
        $futureDate = now('Asia/Jakarta')->addDays(2)->format('Y-m-d');
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => $futureDate,
            'time' => '18:30',
            'guests' => '2',
            'name' => 'Unauthenticated Guest',
            'idempotency_key' => 'm41-guest-preserve-001',
        ])
            ->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.status', 'pending');
    }

    public function test_user_seeder_respects_production_guard_idempotency_and_password_preservation(): void
    {
        $this->seed(RestaurantSeeder::class);

        // 1. Missing env passwords in testing skips safely without creating privileged accounts
        config([
            'bitemap.demo_accounts.admin_password' => null,
            'bitemap.demo_accounts.staff_password' => null,
            'bitemap.demo_accounts.customer_password' => null,
        ]);
        $this->seed(UserSeeder::class);
        $this->assertDatabaseCount('users', 0);

        // 2. Even if env passwords exist, production environment NEVER seeds demo/privileged accounts
        config([
            'bitemap.demo_accounts.admin_password' => 'EnvAdminPass!99',
            'bitemap.demo_accounts.staff_password' => 'EnvStaffPass!99',
            'bitemap.demo_accounts.customer_password' => 'EnvCustPass!99',
        ]);
        $this->app->detectEnvironment(static fn (): string => 'production');
        try {
            $seeder = new UserSeeder();
            $seeder->setContainer($this->app);
            $seeder->run();
            $this->assertDatabaseCount('users', 0);
        } finally {
            // Always restore testing environment
            $this->app->detectEnvironment(static fn (): string => 'testing');
        }

        // 3. Local/testing environment seeds idempotently and preserves existing accounts & passwords
        $this->seed(UserSeeder::class);
        $this->assertDatabaseCount('users', 3);

        $admin = User::query()->where('email', 'admin@bitemap.local')->firstOrFail();
        $staff = User::query()->where('email', 'staff.okiru@bitemap.local')->firstOrFail();
        $customer = User::query()->where('email', 'customer@bitemap.local')->firstOrFail();

        $this->assertSame(UserRole::Admin, $admin->role);
        $this->assertSame(UserRole::Staff, $staff->role);
        $this->assertSame(UserRole::Customer, $customer->role);

        // Change admin's password & simulate different password in config; re-running seeder MUST NOT overwrite it
        $customPasswordHash = Hash::make('OperatorRotated!777');
        $admin->password = $customPasswordHash;
        $admin->save();

        config(['bitemap.demo_accounts.admin_password' => 'DifferentSeederPassword!123']);
        $this->seed(UserSeeder::class);

        $admin->refresh();
        $this->assertDatabaseCount('users', 3);
        $this->assertTrue(Hash::check('OperatorRotated!777', $admin->password));
        $this->assertFalse(Hash::check('DifferentSeederPassword!123', $admin->password));
    }

    public function test_role_middleware_enforces_user_role_enum_consistently(): void
    {
        $customer = User::factory()->customer()->create();
        $staff = User::factory()->create(['role' => UserRole::Staff]);
        $admin = User::factory()->admin()->create();

        Route::middleware(['api.stateful', 'auth:web', EnsureUserHasRole::class . ':admin,staff'])
            ->get('/api/_test/staff-only', static fn () => response()->json(['ok' => true]));

        $this->getJson('/api/_test/staff-only')->assertStatus(401);

        $this->actingAs($customer)->getJson('/api/_test/staff-only')->assertStatus(403);
        $this->actingAs($staff)->getJson('/api/_test/staff-only')->assertStatus(200);
        $this->actingAs($admin)->getJson('/api/_test/staff-only')->assertStatus(200);
    }

    public function test_csrf_mismatch_returns_structured_419_json_on_stateful_api_routes(): void
    {
        $csrfEnforcingMiddleware = new class($this->app, $this->app->make(\Illuminate\Contracts\Encryption\Encrypter::class)) extends ValidateCsrfToken
        {
            protected function runningUnitTests(): bool
            {
                return false;
            }
        };

        $this->app->instance(ValidateCsrfToken::class, $csrfEnforcingMiddleware);

        // Stateful auth POST without X-CSRF-TOKEN / XSRF-TOKEN must fail with 419 JSON envelope
        $this->postJson('/api/auth/login', [
            'email' => 'anyone@example.com',
            'password' => 'SecretPass123!',
        ])
            ->assertStatus(419)
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'CSRF_TOKEN_MISMATCH');

        // With valid session CSRF token from GET /api/auth/csrf, stateful request passes CSRF gate (reaches 401 credential check)
        $csrfToken = $this->getJson('/api/auth/csrf')->assertStatus(200)->json('csrf_token');
        $this->withHeader('X-CSRF-TOKEN', (string) $csrfToken)
            ->postJson('/api/auth/login', [
                'email' => 'anyone@example.com',
                'password' => 'SecretPass123!',
            ])
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_CREDENTIALS');
    }

    public function test_database_seeder_populates_demo_accounts_and_sample_reservations_without_env_vars(): void
    {
        config([
            'bitemap.demo_accounts.admin_password' => null,
            'bitemap.demo_accounts.staff_password' => null,
            'bitemap.demo_accounts.customer_password' => null,
        ]);

        $this->seed(DatabaseSeeder::class);
        // Re-running DatabaseSeeder must stay idempotent
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(3, Restaurant::query()->count());
        $this->assertSame(3, User::query()->count());
        $this->assertGreaterThanOrEqual(8, Reservation::query()->count());

        $admin = User::query()->where('email', 'admin@bitemap.test')->firstOrFail();
        $staff = User::query()->where('email', 'staff@bitemap.test')->firstOrFail();
        $customer = User::query()->where('email', 'user@bitemap.test')->firstOrFail();

        $this->assertSame(UserRole::Admin, $admin->role);
        $this->assertSame(UserRole::Staff, $staff->role);
        $this->assertSame('okiru-ramen', $staff->restaurant?->slug);
        $this->assertSame(UserRole::Customer, $customer->role);

        $this->assertTrue(Hash::check('password123', $admin->password));
        $this->assertTrue(Hash::check('password123', $staff->password));
        $this->assertTrue(Hash::check('password123', $customer->password));

        // Verify standalone Laravel bundled asset fallback route & traversal protection
        $this->get('/assets/restaurants/okiru-ramen/source/Screenshot%202026-10-12%20234732.png')
            ->assertStatus(200);
        $this->get('/assets/../.env')
            ->assertStatus(404);
    }
}
