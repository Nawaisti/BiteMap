<?php

namespace Tests\Feature;

use App\Enums\ReservationStatus;
use App\Models\Reservation;
use App\Models\Restaurant;
use App\Models\User;
use Database\Seeders\RestaurantSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Routing\Route as RoutingRoute;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class AdminReservationApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Carbon::setTestNow(Carbon::create(2026, 11, 20, 5, 0, 0, 'UTC'));
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    /**
     * @return array{reservation: Reservation, access_token: string}
     */
    private function createReservationFor(Restaurant $restaurant, array $overrides = []): array
    {
        $payload = array_merge([
            'date' => '2026-11-25',
            'time' => '18:30',
            'guests' => '2',
            'name' => 'Guest Diner',
            'phone' => '+62 812-1111-2222',
            'email' => 'guest@example.com',
            'notes' => 'Window seat',
        ], $overrides);

        return Reservation::createPendingForGuest($restaurant, $payload);
    }

    public function test_admin_reservation_routes_enforce_stateful_auth_role_and_csrf_middleware(): void
    {
        /** @var RoutingRoute $indexRoute */
        $indexRoute = Route::getRoutes()->getByName('api.admin.reservations.index');
        /** @var RoutingRoute $statusRoute */
        $statusRoute = Route::getRoutes()->getByName('api.admin.reservations.status');

        $this->assertNotNull($indexRoute);
        $this->assertNotNull($statusRoute);

        foreach ([$indexRoute, $statusRoute] as $route) {
            $middleware = $route->gatherMiddleware();
            $this->assertContains('api.stateful', $middleware);
            $this->assertContains('auth:web', $middleware);
            $this->assertContains('role:admin,staff', $middleware);
        }
    }

    public function test_unauthenticated_and_customer_users_cannot_access_admin_reservation_endpoints(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $created = $this->createReservationFor($okiru);
        $bookingCode = $created['reservation']->booking_code;

        // 1. Unauthenticated requests -> 401 UNAUTHENTICATED
        $this->getJson('/api/admin/reservations')
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        $this->getJson("/api/admin/reservations/{$bookingCode}")
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        $this->patchJson("/api/admin/reservations/{$bookingCode}/status", ['status' => 'confirmed'])
            ->assertStatus(401)
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        // 2. Customer role -> 403 FORBIDDEN even when sending invalid payload
        $customer = User::factory()->customer()->create();
        $this->actingAs($customer);

        $this->getJson('/api/admin/reservations')
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        $this->getJson("/api/admin/reservations/{$bookingCode}")
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        $this->patchJson("/api/admin/reservations/{$bookingCode}/status", ['status' => 'bogus_invalid'])
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');
    }

    public function test_staff_listing_and_cross_restaurant_access_are_strictly_scoped_and_tamper_resistant(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $dialoogi = Restaurant::findByIdentifier('dialogi-signature-malang');

        $okiruResA = $this->createReservationFor($okiru, [
            'name' => 'Okiru Guest One',
            'date' => '2026-11-25',
        ])['reservation'];
        $okiruResB = $this->createReservationFor($okiru, [
            'name' => 'Okiru Guest Two',
            'date' => '2026-11-26',
        ])['reservation'];
        $okiruResB->applyOperatorTransition(ReservationStatus::Confirmed, User::factory()->admin()->create());

        $dialoogiRes = $this->createReservationFor($dialoogi, [
            'name' => 'Dialoogi Private Guest',
            'date' => '2026-11-25',
        ])['reservation'];

        $staffOkiru = User::factory()->staff($okiru)->create();
        $this->actingAs($staffOkiru);

        // 1. Staff listing returns only Okiru Ramen records and never exposes token hashes
        $listRes = $this->getJson('/api/admin/reservations')
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('scope.role', 'staff')
            ->assertJsonPath('scope.restaurant_slug', 'okiru-ramen')
            ->assertJsonPath('summary.total', 2)
            ->assertJsonPath('summary.pending', 1)
            ->assertJsonPath('summary.confirmed', 1)
            ->assertJsonPath('count', 2)
            ->assertJsonMissingPath('data.0.access_token_hash');

        $returnedCodes = collect($listRes->json('data'))->pluck('booking_code')->all();
        $this->assertContains($okiruResA->booking_code, $returnedCodes);
        $this->assertContains($okiruResB->booking_code, $returnedCodes);
        $this->assertNotContains($dialoogiRes->booking_code, $returnedCodes);

        // 2. Staff attempting query-parameter manipulation cannot retrieve Dialoogi reservations
        $tamperList = $this->getJson("/api/admin/reservations?restaurant_id={$dialoogi->id}&restaurant={$dialoogi->slug}")
            ->assertStatus(200)
            ->assertJsonPath('count', 2)
            ->assertJsonPath('scope.restaurant_slug', 'okiru-ramen');
        $this->assertNotContains(
            $dialoogiRes->booking_code,
            collect($tamperList->json('data'))->pluck('booking_code')->all()
        );

        // 3. Status, date, and search filters work within Staff's assigned restaurant
        $this->getJson('/api/admin/reservations?status=pending&date=2026-11-25')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.booking_code', $okiruResA->booking_code);

        $this->getJson('/api/admin/reservations?q=Guest+Two')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.booking_code', $okiruResB->booking_code);

        // 4. Direct show and status mutation on another restaurant's booking fail with 403 even with param/body tampering
        $this->getJson("/api/admin/reservations/{$dialoogiRes->booking_code}")
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        $this->patchJson("/api/admin/reservations/{$dialoogiRes->booking_code}/status?restaurant_id={$okiru->id}", [
            'restaurant_id' => $okiru->id,
            'status' => 'confirmed',
        ])
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        // Malformed status against another restaurant still fails with 403 before 422
        $this->patchJson("/api/admin/reservations/{$dialoogiRes->booking_code}/status", [
            'status' => 'not_a_real_status',
        ])
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');

        $this->assertSame(ReservationStatus::Pending, $dialoogiRes->fresh()->status);

        // 5. Unassigned staff (restaurant_id = null) receives zero records and cannot mutate any booking
        $unassignedStaff = User::factory()->create([
            'role' => 'staff',
            'restaurant_id' => null,
        ]);
        $this->actingAs($unassignedStaff);

        $this->getJson('/api/admin/reservations')
            ->assertStatus(200)
            ->assertJsonPath('count', 0)
            ->assertJsonPath('summary.total', 0)
            ->assertJsonPath('restaurants', []);

        $this->patchJson("/api/admin/reservations/{$okiruResA->booking_code}/status", [
            'status' => 'confirmed',
        ])
            ->assertStatus(403)
            ->assertJsonPath('code', 'FORBIDDEN');
    }

    public function test_staff_and_admin_lifecycle_transitions_persist_metadata_and_sync_guest_endpoints(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $dialoogi = Restaurant::findByIdentifier('dialogi-signature-malang');

        // Guest submits reservation via public POST /api/reservations
        $guestCreate = $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-28',
            'time' => '19:00',
            'guests' => '4',
            'name' => 'Rafi Guest',
            'phone' => '+62 812-3333-4444',
        ])->assertStatus(201);

        $bookingCode = (string) $guestCreate->json('data.booking_code');
        $guestToken = (string) $guestCreate->json('data.access_token');

        $staffOkiru = User::factory()->staff($okiru)->create();
        $this->actingAs($staffOkiru);

        // 1. Staff confirms reservation -> confirmed_at & status_note persisted
        $confirmRes = $this->patchJson("/api/admin/reservations/{$bookingCode}/status", [
            'status' => 'confirmed',
            'status_note' => 'Counter seats reserved.',
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'confirmed')
            ->assertJsonPath('data.status_note', 'Counter seats reserved.')
            ->assertJsonPath('data.is_terminal', false);

        $this->assertNotEmpty($confirmRes->json('data.confirmed_at'));

        // Duplicate/concurrent confirmation attempt fails deterministically with 409 INVALID_STATUS_TRANSITION
        $originalConfirmedAt = Reservation::where('booking_code', $bookingCode)->first()->confirmed_at;
        $this->patchJson("/api/admin/reservations/{$bookingCode}/status", [
            'status' => 'confirmed',
        ])
            ->assertStatus(409)
            ->assertJsonPath('code', 'INVALID_STATUS_TRANSITION')
            ->assertJsonPath('data.status', 'confirmed');
        $this->assertEquals($originalConfirmedAt, Reservation::where('booking_code', $bookingCode)->first()->confirmed_at);

        // Guest Ticket and Batch Lookup reflect confirmed status, and Guest cancel is blocked with 409
        $this->withHeader('X-Reservation-Token', $guestToken)
            ->getJson("/api/reservations/{$bookingCode}")
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'confirmed')
            ->assertJsonPath('data.status_note', 'Counter seats reserved.');

        $this->postJson('/api/reservations/lookup', [
            'credentials' => [
                ['booking_code' => $bookingCode, 'access_token' => $guestToken],
            ],
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.0.status', 'confirmed');

        $this->withHeader('X-Reservation-Token', $guestToken)
            ->postJson("/api/reservations/{$bookingCode}/cancel", ['reason' => 'Change of mind'])
            ->assertStatus(409)
            ->assertJsonPath('code', 'INVALID_STATUS_TRANSITION');

        // 2. Staff completes confirmed reservation -> terminal completed
        $this->patchJson("/api/admin/reservations/{$bookingCode}/status", [
            'status' => 'completed',
            'status_note' => 'Seated and checked out.',
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'completed')
            ->assertJsonPath('data.is_terminal', true);

        // Terminal state cannot be reopened or modified
        foreach (['pending', 'confirmed', 'rejected', 'cancelled', 'no_show'] as $nextStatus) {
            $this->patchJson("/api/admin/reservations/{$bookingCode}/status", [
                'status' => $nextStatus,
            ])
                ->assertStatus(409)
                ->assertJsonPath('code', 'INVALID_STATUS_TRANSITION');
        }

        // 3. Decline (rejected) & No-Show & Staff/Admin Cancel flows
        $declineSeed = $this->createReservationFor($okiru, ['name' => 'Declined Guest']);
        $this->patchJson("/api/admin/reservations/{$declineSeed['reservation']->booking_code}/status", [
            'status' => 'rejected',
            'cancellation_reason' => 'Private event buyout.',
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'rejected')
            ->assertJsonPath('data.status_note', 'Private event buyout.')
            ->assertJsonPath('data.cancellation_reason', 'Private event buyout.')
            ->assertJsonPath('data.is_terminal', true);

        $this->withHeader('X-Reservation-Token', $declineSeed['access_token'])
            ->getJson("/api/reservations/{$declineSeed['reservation']->booking_code}")
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'rejected')
            ->assertJsonPath('data.cancellation_reason', 'Private event buyout.');

        $noShowSeed = $this->createReservationFor($okiru, ['name' => 'NoShow Guest']);
        $this->patchJson("/api/admin/reservations/{$noShowSeed['reservation']->booking_code}/status", [
            'status' => 'confirmed',
        ])->assertStatus(200);
        $this->patchJson("/api/admin/reservations/{$noShowSeed['reservation']->booking_code}/status", [
            'status' => 'no_show',
            'status_note' => 'No arrival within 30 minutes.',
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'no_show')
            ->assertJsonPath('data.is_terminal', true);

        // Staff cancels a confirmed booking -> cancelled_by = staff
        $staffCancelSeed = $this->createReservationFor($okiru, ['name' => 'Staff Cancel Guest']);
        $this->patchJson("/api/admin/reservations/{$staffCancelSeed['reservation']->booking_code}/status", [
            'status' => 'confirmed',
        ])->assertStatus(200);
        $this->patchJson("/api/admin/reservations/{$staffCancelSeed['reservation']->booking_code}/status", [
            'status' => 'cancelled',
            'cancellation_reason' => 'Emergency kitchen maintenance.',
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'cancelled')
            ->assertJsonPath('data.cancelled_by', 'staff')
            ->assertJsonPath('data.cancellation_reason', 'Emergency kitchen maintenance.');

        // 4. Admin cross-restaurant access, filtering & cross-restaurant transition
        $dialoogiSeed = $this->createReservationFor($dialoogi, ['name' => 'Dialoogi Admin Target']);
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        $adminAll = $this->getJson('/api/admin/reservations')
            ->assertStatus(200)
            ->assertJsonPath('scope.role', 'admin')
            ->assertJsonPath('summary.total', 5);
        $this->assertCount(3, $adminAll->json('restaurants'));

        $this->getJson('/api/admin/reservations?restaurant=dialogi-signature-malang')
            ->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('summary.total', 1)
            ->assertJsonPath('data.0.booking_code', $dialoogiSeed['reservation']->booking_code);

        $this->patchJson("/api/admin/reservations/{$dialoogiSeed['reservation']->booking_code}/status", [
            'status' => 'cancelled',
            'cancellation_reason' => 'Cancelled by platform admin.',
        ])
            ->assertStatus(200)
            ->assertJsonPath('data.status', 'cancelled')
            ->assertJsonPath('data.cancelled_by', 'admin');
    }

    public function test_admin_status_endpoint_validates_inputs_and_handles_missing_records(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $res = $this->createReservationFor($okiru)['reservation'];
        $admin = User::factory()->admin()->create();
        $this->actingAs($admin);

        $this->getJson('/api/admin/reservations/BM-999999-NOPE99')
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESERVATION_NOT_FOUND');

        $this->patchJson('/api/admin/reservations/BM-999999-NOPE99/status', [
            'status' => 'confirmed',
        ])
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESERVATION_NOT_FOUND');

        $this->patchJson('/api/admin/reservations/1/status', [
            'status' => 'confirmed',
        ])
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESERVATION_NOT_FOUND');

        // 422 on invalid status, >255 status_note, invalid query filters
        $this->patchJson("/api/admin/reservations/{$res->booking_code}/status", [
            'status' => 'invalid_state',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['status']);

        $this->patchJson("/api/admin/reservations/{$res->booking_code}/status", [
            'status' => 'confirmed',
            'status_note' => str_repeat('a', 256),
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['status_note']);

        $this->getJson('/api/admin/reservations?status=invalid_filter&date=25-11-2026')
            ->assertStatus(422)
            ->assertJsonValidationErrors(['status', 'date']);
    }
}
