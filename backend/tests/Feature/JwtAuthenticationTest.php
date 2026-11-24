<?php

namespace Tests\Feature;

use App\Models\Reservation;
use App\Models\Restaurant;
use App\Models\User;
use App\Services\JwtTokenService;
use Database\Seeders\RestaurantSeeder;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Routing\Route as RoutingRoute;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class JwtAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Carbon::setTestNow(Carbon::create(2026, 11, 25, 10, 0, 0, 'UTC'));
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_jwt_routes_are_stateless_and_do_not_replace_session_routes(): void
    {
        /** @var RoutingRoute $jwtLogin */
        $jwtLogin = Route::getRoutes()->getByName('api.jwt.login');
        /** @var RoutingRoute $jwtMe */
        $jwtMe = Route::getRoutes()->getByName('api.jwt.me');
        /** @var RoutingRoute $jwtAdminIndex */
        $jwtAdminIndex = Route::getRoutes()->getByName('api.jwt.admin.reservations.index');
        /** @var RoutingRoute $sessionLogin */
        $sessionLogin = Route::getRoutes()->getByName('api.auth.login');

        $this->assertNotNull($jwtLogin);
        $this->assertNotNull($jwtMe);
        $this->assertNotNull($jwtAdminIndex);
        $this->assertNotNull($sessionLogin);

        $this->assertNotContains('api.stateful', $jwtLogin->gatherMiddleware());
        $this->assertContains('auth.jwt', $jwtMe->gatherMiddleware());
        $this->assertContains('auth.jwt', $jwtAdminIndex->gatherMiddleware());
        $this->assertContains('role:admin,staff', $jwtAdminIndex->gatherMiddleware());
        $this->assertContains('api.stateful', $sessionLogin->gatherMiddleware());
    }

    public function test_jwt_login_validates_credentials_and_returns_signed_token(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');

        $staff = User::factory()->staff($okiru)->create([
            'name' => 'Okiru Host Staff',
            'email' => 'jwt.staff@bitemap.local',
            'password' => Hash::make('JwtStaffPass!2026'),
        ]);

        // Validation errors reject cleanly with 422
        $this->postJson('/api/jwt/login', [
            'email' => 'not-an-email',
            'password' => '',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['email', 'password']);

        // Valid login returns JWT + bearer metadata + safe user object without session cookies
        $response = $this->postJson('/api/jwt/login', [
            'email' => '  JWT.STAFF@BITEMAP.LOCAL ',
            'password' => 'JwtStaffPass!2026',
        ]);

        $response->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('token_type', 'bearer')
            ->assertJsonPath('expires_in', 3600)
            ->assertJsonPath('user.id', $staff->id)
            ->assertJsonPath('user.email', 'jwt.staff@bitemap.local')
            ->assertJsonPath('user.role', 'staff')
            ->assertJsonPath('user.restaurant_slug', 'okiru-ramen')
            ->assertJsonMissingPath('user.password')
            ->assertJsonMissingPath('user.remember_token');

        $response->assertCookieMissing(config('session.cookie'));

        $token = (string) $response->json('access_token');
        $this->assertNotEmpty($token);

        // Verify token claims produced using firebase/php-jwt
        $secret = (string) config('bitemap.jwt.secret');
        JWT::$timestamp = Carbon::now()->getTimestamp();
        try {
            $decoded = JWT::decode($token, new Key($secret, 'HS256'));
        } finally {
            JWT::$timestamp = null;
        }
        $this->assertSame((string) $staff->id, (string) $decoded->sub);
        $this->assertSame((string) config('bitemap.jwt.issuer'), (string) $decoded->iss);
        $this->assertSame(Carbon::now()->getTimestamp() + 3600, (int) $decoded->exp);
        $this->assertObjectNotHasProperty('password', $decoded);
        $this->assertObjectNotHasProperty('role', $decoded);
        $this->assertObjectNotHasProperty('restaurant_id', $decoded);
    }

    public function test_jwt_login_rejects_wrong_password_and_nonexistent_user_without_enumeration(): void
    {
        User::factory()->customer()->create([
            'email' => 'jwt.cust@bitemap.local',
            'password' => Hash::make('RealSecret!123'),
        ]);

        $wrongPassword = $this->postJson('/api/jwt/login', [
            'email' => 'jwt.cust@bitemap.local',
            'password' => 'WrongPassword!123',
        ]);

        $nonExistent = $this->postJson('/api/jwt/login', [
            'email' => 'missing.user@bitemap.local',
            'password' => 'WrongPassword!123',
        ]);

        $wrongPassword->assertStatus(401)
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'INVALID_CREDENTIALS')
            ->assertJsonMissingPath('access_token');

        $nonExistent->assertStatus(401)
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'INVALID_CREDENTIALS')
            ->assertJsonMissingPath('access_token');

        $this->assertSame(
            $wrongPassword->json('message'),
            $nonExistent->json('message'),
            'Error message must remain identical across invalid password and unknown email.'
        );
    }

    public function test_jwt_missing_or_weak_secret_fails_closed(): void
    {
        User::factory()->customer()->create([
            'email' => 'failclosed@bitemap.local',
            'password' => Hash::make('SecretPass!123'),
        ]);

        config()->set('bitemap.jwt.secret', 'short-insecure-secret');

        $this->postJson('/api/jwt/login', [
            'email' => 'failclosed@bitemap.local',
            'password' => 'SecretPass!123',
        ])
            ->assertStatus(503)
            ->assertJsonPath('code', 'JWT_NOT_CONFIGURED');

        $this->withHeader('Authorization', 'Bearer some.jwt.token')
            ->getJson('/api/jwt/me')
            ->assertStatus(503)
            ->assertJsonPath('code', 'JWT_NOT_CONFIGURED');
    }

    public function test_protected_jwt_endpoints_accept_valid_token_and_resolve_live_database_user(): void
    {
        $customer = User::factory()->customer()->create([
            'name' => 'Initial Diner',
            'email' => 'live.diner@bitemap.local',
            'password' => Hash::make('CustomerPass!123'),
        ]);

        $loginResp = $this->postJson('/api/jwt/login', [
            'email' => 'live.diner@bitemap.local',
            'password' => 'CustomerPass!123',
        ])->assertStatus(200);

        $token = (string) $loginResp->json('access_token');

        // Mutate database record after token issuance to verify fresh DB lookup
        $customer->name = 'Updated Diner From DB';
        $customer->save();

        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/jwt/me')
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('user.id', $customer->id)
            ->assertJsonPath('user.name', 'Updated Diner From DB')
            ->assertJsonPath('user.email', 'live.diner@bitemap.local')
            ->assertJsonPath('user.role', 'customer')
            ->assertJsonPath('token_claims.sub', (string) $customer->id);
    }

    public function test_protected_jwt_endpoint_rejects_missing_malformed_wrong_signature_tampered_and_expired_tokens(): void
    {
        $user = User::factory()->customer()->create([
            'email' => 'token.checks@bitemap.local',
            'password' => Hash::make('TokenPass!123'),
        ]);

        /** @var JwtTokenService $service */
        $service = app(JwtTokenService::class);
        $validToken = $service->issueForUser($user, 300)['access_token'];

        // 1. No Authorization header -> 401 UNAUTHENTICATED
        $this->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED')
            ->assertJsonPath('message', 'Unauthenticated.');

        // 2. Web session login alone must NOT bypass JWT middleware when Bearer token is missing
        $this->actingAs($user)
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        // 3. Non-Bearer / malformed header / malformed token -> 401 INVALID_TOKEN
        $this->withHeader('Authorization', 'Basic dXNlcjpwYXNz')
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');

        $this->withHeader('Authorization', 'Bearer malformed.token.value')
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');

        // 4. Signed with different secret -> 401 INVALID_TOKEN
        $wrongSecretToken = JWT::encode([
            'iss' => config('bitemap.jwt.issuer'),
            'sub' => (string) $user->id,
            'iat' => Carbon::now()->getTimestamp(),
            'nbf' => Carbon::now()->getTimestamp(),
            'exp' => Carbon::now()->getTimestamp() + 300,
        ], 'another-completely-different-secret-32chars', 'HS256');

        $this->withHeader('Authorization', 'Bearer ' . $wrongSecretToken)
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');

        // 5. Tampered payload segment with original signature -> 401 INVALID_TOKEN
        $parts = explode('.', $validToken);
        $tamperedPayload = rtrim(strtr(base64_encode(json_encode([
            'iss' => config('bitemap.jwt.issuer'),
            'sub' => '9999',
            'role' => 'admin',
            'iat' => Carbon::now()->getTimestamp(),
            'exp' => Carbon::now()->getTimestamp() + 300,
        ])), '+/', '-_'), '=');
        $tamperedToken = $parts[0] . '.' . $tamperedPayload . '.' . $parts[2];

        $this->withHeader('Authorization', 'Bearer ' . $tamperedToken)
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');

        // 6. Unsigned alg=none forgery attempt -> 401 INVALID_TOKEN
        $noneHeader = rtrim(strtr(base64_encode('{"alg":"none","typ":"JWT"}'), '+/', '-_'), '=');
        $noneToken = $noneHeader . '.' . $parts[1] . '.';
        $this->withHeader('Authorization', 'Bearer ' . $noneToken)
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');

        // 7. Wrong issuer -> 401 INVALID_TOKEN
        $wrongIssuerToken = JWT::encode([
            'iss' => 'https://untrusted.example.com',
            'sub' => (string) $user->id,
            'iat' => Carbon::now()->getTimestamp(),
            'nbf' => Carbon::now()->getTimestamp(),
            'exp' => Carbon::now()->getTimestamp() + 300,
        ], (string) config('bitemap.jwt.secret'), 'HS256');
        $this->withHeader('Authorization', 'Bearer ' . $wrongIssuerToken)
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');

        // 8. Deleted user referenced by valid signature -> 401 INVALID_TOKEN
        $deletedUserToken = JWT::encode([
            'iss' => config('bitemap.jwt.issuer'),
            'sub' => '999999',
            'iat' => Carbon::now()->getTimestamp(),
            'nbf' => Carbon::now()->getTimestamp(),
            'exp' => Carbon::now()->getTimestamp() + 300,
        ], (string) config('bitemap.jwt.secret'), 'HS256');
        $this->withHeader('Authorization', 'Bearer ' . $deletedUserToken)
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'INVALID_TOKEN');

        // 9. Expired token -> 401 TOKEN_EXPIRED
        Carbon::setTestNow(Carbon::now()->copy()->addSeconds(305));
        $this->withHeader('Authorization', 'Bearer ' . $validToken)
            ->getJson('/api/jwt/me')
            ->assertStatus(401)
            ->assertJsonPath('code', 'TOKEN_EXPIRED')
            ->assertJsonPath('message', 'Token has expired.');
    }

    public function test_jwt_preserves_role_authorization_and_staff_restaurant_scoping(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $dialoogi = Restaurant::findByIdentifier('dialogi-signature-malang');

        $okiruBooking = Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-29',
            'time' => '18:30',
            'guests' => '2',
            'name' => 'Okiru Guest',
            'phone' => '+62 812-0000-0001',
        ]);
        $dialoogiBooking = Reservation::createPendingForGuest($dialoogi, [
            'date' => '2026-11-29',
            'time' => '19:30',
            'guests' => '2',
            'name' => 'Dialoogi Guest',
            'phone' => '+62 812-0000-0002',
        ]);

        $customer = User::factory()->customer()->create(['password' => Hash::make('Pass!123456')]);
        $staff = User::factory()->staff($okiru)->create(['password' => Hash::make('Pass!123456')]);
        $admin = User::factory()->admin()->create(['password' => Hash::make('Pass!123456')]);

        $customerToken = (string) $this->postJson('/api/jwt/login', [
            'email' => $customer->email,
            'password' => 'Pass!123456',
        ])->assertStatus(200)->json('access_token');

        $staffToken = (string) $this->postJson('/api/jwt/login', [
            'email' => $staff->email,
            'password' => 'Pass!123456',
        ])->assertStatus(200)->json('access_token');

        $adminToken = (string) $this->postJson('/api/jwt/login', [
            'email' => $admin->email,
            'password' => 'Pass!123456',
        ])->assertStatus(200)->json('access_token');

        // Customer has valid JWT (/api/jwt/me -> 200) but cannot access admin reservations (403)
        $this->withHeader('Authorization', 'Bearer ' . $customerToken)
            ->getJson('/api/jwt/me')
            ->assertStatus(200);

        $this->withHeader('Authorization', 'Bearer ' . $customerToken)
            ->getJson('/api/jwt/admin/reservations')
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        // Staff receives only assigned restaurant reservations regardless of query filter override
        $this->withHeader('Authorization', 'Bearer ' . $staffToken)
            ->getJson('/api/jwt/admin/reservations?restaurant=dialogi-signature-malang')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('scope.restaurant_slug', 'okiru-ramen')
            ->assertJsonPath('data.0.booking_code', $okiruBooking['reservation']->booking_code);

        // Staff is blocked with 403 from viewing Dialoogi reservation
        $this->withHeader('Authorization', 'Bearer ' . $staffToken)
            ->getJson('/api/jwt/admin/reservations/' . $dialoogiBooking['reservation']->booking_code)
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        // Admin retains cross-restaurant filter & single show access via JWT
        $this->withHeader('Authorization', 'Bearer ' . $adminToken)
            ->getJson('/api/jwt/admin/reservations?restaurant=dialogi-signature-malang')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.booking_code', $dialoogiBooking['reservation']->booking_code);

        $this->withHeader('Authorization', 'Bearer ' . $adminToken)
            ->getJson('/api/jwt/admin/reservations/' . $dialoogiBooking['reservation']->booking_code)
            ->assertStatus(200)
            ->assertJsonPath('data.restaurant.slug', 'dialogi-signature-malang');
    }

    public function test_session_auth_public_catalog_and_guest_reservations_remain_unaffected(): void
    {
        $this->seed(RestaurantSeeder::class);

        $customer = User::factory()->customer()->create([
            'email' => 'session.still.works@bitemap.local',
            'password' => Hash::make('SessionPass!123'),
        ]);

        // 1. Public discovery remains open without JWT
        $this->getJson('/api/restaurants')
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('count', 3);

        // 2. Guest reservation creation & token retrieval remain open without JWT
        $guestCreate = $this->postJson('/api/reservations', [
            'restaurant' => 'okiru-ramen',
            'date' => '2026-11-29',
            'time' => '19:00',
            'guests' => '2',
            'name' => 'Unauthenticated Guest',
            'phone' => '+62 812-8888-9999',
        ])->assertStatus(201);

        $bookingCode = (string) $guestCreate->json('data.booking_code');
        $accessToken = (string) $guestCreate->json('data.access_token');

        $this->withHeader('X-Reservation-Token', $accessToken)
            ->getJson('/api/reservations/' . $bookingCode)
            ->assertStatus(200)
            ->assertJsonPath('data.booking_code', $bookingCode);

        // 3. Existing session/cookie auth still works cleanly without interference from JWT tests
        $this->getJson('/api/auth/csrf')->assertStatus(200);
        $this->postJson('/api/auth/login', [
            'email' => 'session.still.works@bitemap.local',
            'password' => 'SessionPass!123',
        ])->assertStatus(200)->assertJsonPath('user.email', 'session.still.works@bitemap.local');

        $this->getJson('/api/auth/me')
            ->assertStatus(200)
            ->assertJsonPath('user.id', $customer->id);
    }
}
