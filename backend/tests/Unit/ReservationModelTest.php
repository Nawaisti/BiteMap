<?php

namespace Tests\Unit;

use App\Enums\ReservationStatus;
use App\Models\Reservation;
use App\Models\Restaurant;
use App\Models\User;
use Database\Seeders\RestaurantSeeder;
use DateTimeImmutable;
use DateTimeZone;
use DomainException;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class ReservationModelTest extends TestCase
{
    use RefreshDatabase;

    public function test_reservations_table_schema_and_mass_assignment_protection(): void
    {
        $this->assertTrue(Schema::hasTable('reservations'));

        foreach ([
            'id',
            'booking_code',
            'access_token_hash',
            'restaurant_id',
            'user_id',
            'guest_name',
            'guest_phone',
            'guest_email',
            'reservation_date',
            'reservation_time',
            'party_size_code',
            'notes',
            'status',
            'status_note',
            'idempotency_key',
            'confirmed_at',
            'cancelled_at',
            'cancelled_by',
            'cancellation_reason',
            'restaurant_name_snapshot',
            'created_at',
            'updated_at',
        ] as $column) {
            $this->assertTrue(
                Schema::hasColumn('reservations', $column),
                "Missing expected column on reservations table: {$column}"
            );
        }

        $model = new Reservation();
        $fillable = $model->getFillable();

        foreach ([
            'status',
            'status_note',
            'booking_code',
            'access_token_hash',
            'confirmed_at',
            'cancelled_at',
            'cancelled_by',
            'cancellation_reason',
            'user_id',
            'restaurant_name_snapshot',
        ] as $protectedColumn) {
            $this->assertNotContains(
                $protectedColumn,
                $fillable,
                "Sensitive column '{$protectedColumn}' must not be mass-assignable."
            );
        }

        $this->assertContains('access_token_hash', $model->getHidden());
    }

    public function test_reservation_creation_relationships_token_hashing_and_delete_restriction(): void
    {
        $this->seed(RestaurantSeeder::class);

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $this->assertNotNull($okiru);

        $created = Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-25',
            'time' => '18:30',
            'guests' => '4',
            'name' => 'Andi Wijaya',
            'phone' => '+62 812-3456-7890',
            'email' => 'andi@example.com',
            'notes' => 'Quiet corner table',
            'idempotency_key' => 'unit-key-001',
        ]);

        $reservation = $created['reservation'];
        $plainToken = $created['access_token'];

        // 1. Creation & initial status
        $this->assertNotNull($reservation->id);
        $this->assertSame(ReservationStatus::Pending, $reservation->status);
        $this->assertSame('Okiru Ramen', $reservation->restaurant_name_snapshot);
        $this->assertMatchesRegularExpression('/^BM-\d{6}-[A-Z0-9]{6,8}$/', $reservation->booking_code);

        // 2. Restaurant & nullable User relationships
        $this->assertTrue($reservation->restaurant->is($okiru));
        $this->assertCount(1, $okiru->reservations);
        $this->assertNull($reservation->user);

        $user = User::factory()->create();
        $reservation->user_id = $user->id;
        $reservation->save();
        $this->assertTrue($reservation->fresh()->user->is($user));

        // Deleting user nulls out user_id without deleting the reservation
        $user->delete();
        $this->assertNull($reservation->fresh()->user_id);

        // 3. Plaintext token never stored; SHA-256 hash verified in constant time
        $rawRow = DB::table('reservations')->where('id', $reservation->id)->first();
        $this->assertNotNull($rawRow);
        $this->assertNotSame($plainToken, $rawRow->access_token_hash);
        $this->assertSame(hash('sha256', $plainToken), $rawRow->access_token_hash);
        $this->assertTrue($reservation->verifyAccessToken($plainToken));
        $this->assertFalse($reservation->verifyAccessToken('wrong-token'));
        $this->assertFalse($reservation->verifyAccessToken(''));
        $this->assertFalse($reservation->verifyAccessToken(null));

        // 4. Serialized arrays never leak access_token_hash
        $this->assertArrayNotHasKey('access_token_hash', $reservation->toArray());
        $this->assertArrayNotHasKey('access_token_hash', $reservation->toPublicApiArray());

        // 5. Booking code uniqueness
        $codes = [];
        for ($i = 0; $i < 15; $i++) {
            $codes[] = Reservation::generateUniqueBookingCode();
        }
        $this->assertCount(15, array_unique($codes));

        // 6. Restaurant deletion is restricted while reservation exists
        $this->expectException(QueryException::class);
        $okiru->delete();
    }

    public function test_status_transitions_and_guest_cancellation_rules(): void
    {
        $this->seed(RestaurantSeeder::class);
        $okiru = Restaurant::findByIdentifier('okiru-ramen');

        $created = Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-26',
            'time' => '19:00',
            'guests' => '2',
            'name' => 'Siti Rahma',
        ]);
        $reservation = $created['reservation'];

        // Guest cannot transition Pending -> Confirmed
        $this->assertFalse(ReservationStatus::Pending->canTransitionTo(ReservationStatus::Confirmed, byGuest: true));
        $this->assertTrue(ReservationStatus::Pending->canTransitionTo(ReservationStatus::Cancelled, byGuest: true));

        // Guest cancellation records timestamp and actor
        $reservation->cancelByGuest('Change of plans');
        $this->assertSame(ReservationStatus::Cancelled, $reservation->status);
        $this->assertSame('guest', $reservation->cancelled_by);
        $this->assertSame('Change of plans', $reservation->cancellation_reason);
        $this->assertNotNull($reservation->cancelled_at);

        // Terminal state cannot transition again
        $this->assertTrue($reservation->status->isTerminal());
        $this->expectException(DomainException::class);
        $reservation->cancelByGuest('Second attempt');
    }

    public function test_restaurant_opening_hours_and_jakarta_timezone_validation(): void
    {
        $tz = new DateTimeZone('Asia/Jakarta');
        // Fixed reference time: Monday 2026-11-16 14:00 WIB
        $nowWib = new DateTimeImmutable('2026-11-16 14:00:00', $tz);

        $restaurant = new Restaurant([
            'name' => 'Test Bistro',
            'slug' => 'test-bistro',
            'reservation_enabled' => true,
            'hours' => [
                'Monday' => '10:00 - 22:00',
                'Tuesday' => '10:00 – 22:00',
                'Wednesday' => '10:00 — 22:00',
                'Thursday' => '24h',
                'Friday' => '00:00 - 24:00',
                'Saturday' => '18:00 – 02:00',
                'Sunday' => 'Closed',
            ],
        ]);

        // Hyphen, en-dash, em-dash, 24h, 00:00-24:00, and overnight spillover
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-16', '15:00', $nowWib)['accepted']);
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-17', '10:00', $nowWib)['accepted']);
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-18', '21:30', $nowWib)['accepted']);
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-19', '03:30', $nowWib)['accepted']);
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-20', '23:45', $nowWib)['accepted']);

        // Saturday 2026-11-21 has schedule "18:00 – 02:00" and Friday is "00:00 - 24:00" (not overnight spillover).
        // Therefore Saturday 01:15 and 17:59 must be rejected as before Saturday's 18:00 opening time.
        $satEarlyMorning = $restaurant->acceptsReservationAt('2026-11-21', '01:15', $nowWib);
        $this->assertFalse($satEarlyMorning['accepted']);
        $this->assertSame('OUTSIDE_OPERATING_HOURS', $satEarlyMorning['code']);

        $satBeforeOpen = $restaurant->acceptsReservationAt('2026-11-21', '17:59', $nowWib);
        $this->assertFalse($satBeforeOpen['accepted']);
        $this->assertSame('OUTSIDE_OPERATING_HOURS', $satBeforeOpen['code']);

        // Saturday evening during 18:00 – 02:00 shift is accepted
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-21', '18:00', $nowWib)['accepted']);
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-21', '23:30', $nowWib)['accepted']);

        // Sunday 2026-11-22 early morning (00:30, 01:59) is accepted via Saturday's 18:00 – 02:00 spillover even though Sunday is "Closed"
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-22', '00:30', $nowWib)['accepted']);
        $this->assertTrue($restaurant->acceptsReservationAt('2026-11-22', '01:59', $nowWib)['accepted']);

        // Sunday 02:00 (exact closing boundary of Saturday spillover) is rejected because Sunday is Closed
        $sundayBoundary = $restaurant->acceptsReservationAt('2026-11-22', '02:00', $nowWib);
        $this->assertFalse($sundayBoundary['accepted']);
        $this->assertSame('RESTAURANT_CLOSED_DAY', $sundayBoundary['code']);

        // Outside operating hours & closing boundary
        $outside = $restaurant->acceptsReservationAt('2026-11-17', '09:30', $nowWib);
        $this->assertFalse($outside['accepted']);
        $this->assertSame('OUTSIDE_OPERATING_HOURS', $outside['code']);

        $atClosing = $restaurant->acceptsReservationAt('2026-11-17', '22:00', $nowWib);
        $this->assertFalse($atClosing['accepted']);
        $this->assertSame('OUTSIDE_OPERATING_HOURS', $atClosing['code']);

        // Closed day
        $closedDay = $restaurant->acceptsReservationAt('2026-11-22', '12:00', $nowWib);
        $this->assertFalse($closedDay['accepted']);
        $this->assertSame('RESTAURANT_CLOSED_DAY', $closedDay['code']);

        // Same-day past time & < 30 min lead time
        $pastTime = $restaurant->acceptsReservationAt('2026-11-16', '13:30', $nowWib);
        $this->assertFalse($pastTime['accepted']);
        $this->assertSame('PAST_TIME', $pastTime['code']);

        $shortLead = $restaurant->acceptsReservationAt('2026-11-16', '14:15', $nowWib);
        $this->assertFalse($shortLead['accepted']);
        $this->assertSame('INSUFFICIENT_LEAD_TIME', $shortLead['code']);

        // Empty opening hours rejected
        $noHours = new Restaurant([
            'name' => 'No Hours Spot',
            'slug' => 'no-hours-spot',
            'reservation_enabled' => true,
            'hours' => [],
        ]);
        $emptyCheck = $noHours->acceptsReservationAt('2026-11-17', '18:00', $nowWib);
        $this->assertFalse($emptyCheck['accepted']);
        $this->assertSame('MISSING_OPENING_HOURS', $emptyCheck['code']);
    }

    public function test_overnight_spillover_edge_cases_and_formats(): void
    {
        $tz = new DateTimeZone('Asia/Jakarta');
        $nowWib = new DateTimeImmutable('2026-11-16 12:00:00', $tz);

        // Case 1: Saturday overnight (18:00 – 02:00) spilling into Sunday which has daytime hours (10:00 – 22:00)
        $openSundayBistro = new Restaurant([
            'name' => 'Late Night Lounge',
            'slug' => 'late-night-lounge',
            'reservation_enabled' => true,
            'hours' => [
                'Friday' => 'Closed',
                'Saturday' => '18:00 – 02:00',
                'Sunday' => '10:00 — 22:00',
            ],
        ]);

        // Previous day closed (Friday = Closed) and current day open (Saturday = 18:00 – 02:00):
        // Saturday 01:00 must be rejected (no Friday spillover; before Saturday 18:00 open)
        $satEarly = $openSundayBistro->acceptsReservationAt('2026-11-21', '01:00', $nowWib);
        $this->assertFalse($satEarly['accepted']);
        $this->assertSame('OUTSIDE_OPERATING_HOURS', $satEarly['code']);

        // Sunday 00:30 and 01:59 accepted via Saturday overnight spillover
        $this->assertTrue($openSundayBistro->acceptsReservationAt('2026-11-22', '00:30', $nowWib)['accepted']);
        $this->assertTrue($openSundayBistro->acceptsReservationAt('2026-11-22', '01:59', $nowWib)['accepted']);

        // Sunday 02:00 rejected at exact overnight closing boundary (and before Sunday 10:00 open)
        $sunCloseBoundary = $openSundayBistro->acceptsReservationAt('2026-11-22', '02:00', $nowWib);
        $this->assertFalse($sunCloseBoundary['accepted']);
        $this->assertSame('OUTSIDE_OPERATING_HOURS', $sunCloseBoundary['code']);

        // Sunday 10:00 accepted on Sunday's normal schedule
        $this->assertTrue($openSundayBistro->acceptsReservationAt('2026-11-22', '10:00', $nowWib)['accepted']);

        // Case 2: Both days closed (Saturday = Closed, Sunday = Tutup)
        $bothClosedBistro = new Restaurant([
            'name' => 'Weekday Only Spot',
            'slug' => 'weekday-only-spot',
            'reservation_enabled' => true,
            'hours' => [
                'Saturday' => 'Closed',
                'Sunday' => 'Tutup',
            ],
        ]);

        $bothClosedRes = $bothClosedBistro->acceptsReservationAt('2026-11-22', '00:30', $nowWib);
        $this->assertFalse($bothClosedRes['accepted']);
        $this->assertSame('RESTAURANT_CLOSED_DAY', $bothClosedRes['code']);
    }

    public function test_precise_minimum_lead_time_with_seconds_and_server_timezone_independence(): void
    {
        $tz = new DateTimeZone('Asia/Jakarta');

        $restaurant = new Restaurant([
            'name' => 'Precision Kitchen',
            'slug' => 'precision-kitchen',
            'reservation_enabled' => true,
            'hours' => [
                'Monday' => '10:00 - 22:00',
                'Tuesday' => '10:00 - 22:00',
                'Wednesday' => '10:00 - 22:00',
            ],
        ]);

        $originalServerTz = date_default_timezone_get();

        try {
            // Set PHP process timezone to America/New_York to prove Asia/Jakarta independence
            date_default_timezone_set('America/New_York');

            // Target reservation slot: Monday 2026-11-16 at 15:00:00 WIB
            // 1. 29m 59s ahead (now = 14:30:01 WIB) -> REJECTED (INSUFFICIENT_LEAD_TIME)
            $now29m59s = new DateTimeImmutable('2026-11-16 14:30:01', $tz);
            $res29m59s = $restaurant->acceptsReservationAt('2026-11-16', '15:00', $now29m59s, 30);
            $this->assertFalse($res29m59s['accepted']);
            $this->assertSame('INSUFFICIENT_LEAD_TIME', $res29m59s['code']);

            // 2. 30m 00s ahead (now = 14:30:00 WIB) -> ACCEPTED
            $now30m00s = new DateTimeImmutable('2026-11-16 14:30:00', $tz);
            $res30m00s = $restaurant->acceptsReservationAt('2026-11-16', '15:00', $now30m00s, 30);
            $this->assertTrue($res30m00s['accepted']);

            // 3. 30m 01s ahead (now = 14:29:59 WIB) -> ACCEPTED
            $now30m01s = new DateTimeImmutable('2026-11-16 14:29:59', $tz);
            $res30m01s = $restaurant->acceptsReservationAt('2026-11-16', '15:00', $now30m01s, 30);
            $this->assertTrue($res30m01s['accepted']);

            // 4. Same-day past time by 1 second (now = 15:00:01 WIB for 15:00:00 slot) -> REJECTED (PAST_TIME)
            $nowPast1s = new DateTimeImmutable('2026-11-16 15:00:01', $tz);
            $resPast1s = $restaurant->acceptsReservationAt('2026-11-16', '15:00', $nowPast1s, 30);
            $this->assertFalse($resPast1s['accepted']);
            $this->assertSame('PAST_TIME', $resPast1s['code']);

            // 5. Future date (2026-11-18 at 10:00 WIB) -> ACCEPTED
            $resFutureDate = $restaurant->acceptsReservationAt('2026-11-18', '10:00', $now29m59s, 30);
            $this->assertTrue($resFutureDate['accepted']);
        } finally {
            date_default_timezone_set($originalServerTz);
        }
    }

    public function test_composite_unique_idempotency_key_allows_same_key_across_different_restaurants(): void
    {
        $this->seed(RestaurantSeeder::class);

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $dialoogi = Restaurant::findByIdentifier('dialogi-signature-malang');
        $this->assertNotNull($okiru);
        $this->assertNotNull($dialoogi);

        $sharedKey = 'shared-cross-restaurant-key-001';

        // 1. Same idempotency_key across different restaurants succeeds
        $first = Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-25',
            'time' => '18:00',
            'guests' => '2',
            'name' => 'Rina Kusuma',
            'idempotency_key' => $sharedKey,
        ])['reservation'];

        $second = Reservation::createPendingForGuest($dialoogi, [
            'date' => '2026-11-25',
            'time' => '18:00',
            'guests' => '2',
            'name' => 'Rina Kusuma',
            'idempotency_key' => $sharedKey,
        ])['reservation'];

        $this->assertNotSame($first->id, $second->id);
        $this->assertSame($sharedKey, $first->idempotency_key);
        $this->assertSame($sharedKey, $second->idempotency_key);

        // 2. Multiple NULL idempotency_key rows for the same restaurant succeed
        $nullFirst = Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-25',
            'time' => '19:00',
            'guests' => '2',
            'name' => 'Guest Null One',
            'idempotency_key' => null,
        ])['reservation'];

        $nullSecond = Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-25',
            'time' => '19:30',
            'guests' => '3',
            'name' => 'Guest Null Two',
            'idempotency_key' => null,
        ])['reservation'];

        $this->assertNotSame($nullFirst->id, $nullSecond->id);

        // 3. Duplicate (restaurant_id, idempotency_key) on the same restaurant is blocked by database unique index
        $this->expectException(QueryException::class);
        Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-26',
            'time' => '20:00',
            'guests' => '4',
            'name' => 'Duplicate Key Same Restaurant',
            'idempotency_key' => $sharedKey,
        ]);
    }
}
