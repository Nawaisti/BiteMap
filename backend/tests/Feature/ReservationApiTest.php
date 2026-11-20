<?php

namespace Tests\Feature;

use App\Enums\ReservationStatus;
use App\Models\Reservation;
use App\Models\Restaurant;
use Database\Seeders\RestaurantSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class ReservationApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Freeze test clock at Tuesday 2026-11-17 12:00:00 WIB (05:00:00 UTC)
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 5, 0, 0, 'UTC'));
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_guest_can_create_reservation_with_pending_status_and_hashed_token(): void
    {
        $this->seed(RestaurantSeeder::class);

        // Phone omitted (optional)
        $response = $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-20',
            'time' => '18:30',
            'guests' => '4',
            'name' => '  Rafi Pratama  ',
            'notes' => 'Near the counter please',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.status', 'pending')
            ->assertJsonPath('data.restaurant.id', 'okiru-ramen')
            ->assertJsonPath('data.restaurant_name', 'Okiru Ramen')
            ->assertJsonPath('data.date', '2026-11-20')
            ->assertJsonPath('data.time', '18:30')
            ->assertJsonPath('data.guests', '4')
            ->assertJsonPath('data.name', 'Rafi Pratama')
            ->assertJsonPath('data.phone', null)
            ->assertJsonPath('data.notes', 'Near the counter please')
            ->assertJsonMissingPath('data.access_token_hash');

        $bookingCode = (string) $response->json('data.booking_code');
        $plainToken = (string) $response->json('data.access_token');

        $this->assertMatchesRegularExpression('/^BM-261120-[A-Z0-9]{6,8}$/', $bookingCode);
        $this->assertSame(64, strlen($plainToken));

        $rawRow = DB::table('reservations')->where('booking_code', $bookingCode)->first();
        $this->assertNotNull($rawRow);
        $this->assertSame('pending', $rawRow->status);
        $this->assertSame('Okiru Ramen', $rawRow->restaurant_name_snapshot);
        $this->assertSame(hash('sha256', $plainToken), $rawRow->access_token_hash);
        $this->assertNotSame($plainToken, $rawRow->access_token_hash);

        // Numeric restaurant db_id and valid phone also accepted
        $dialoogi = Restaurant::findByIdentifier('dialogi-signature-malang');
        $withPhone = $this->postJson('/api/reservations', [
            'restaurant_id' => (string) $dialoogi->id,
            'date' => '2026-11-21',
            'time' => '19:30',
            'guests' => '2',
            'name' => 'Nadia Putri',
            'phone' => '+62 (812) 3456-7890',
            'email' => 'nadia@example.com',
        ]);

        $withPhone->assertStatus(201)
            ->assertJsonPath('data.status', 'pending')
            ->assertJsonPath('data.restaurant.id', 'dialogi-signature-malang')
            ->assertJsonPath('data.phone', '+62 (812) 3456-7890')
            ->assertJsonPath('data.email', 'nadia@example.com');
    }

    public function test_creation_supports_all_allowed_guest_counts_and_rejects_invalid_values(): void
    {
        $this->seed(RestaurantSeeder::class);

        foreach (['1', '2', '3', '4', '5', '6', '7+'] as $idx => $guestValue) {
            $res = $this->postJson('/api/reservations', [
                'restaurant_id' => 'okiru-ramen',
                'date' => '2026-11-25',
                'time' => sprintf('1%d:00', $idx + 1),
                'guests' => $guestValue,
                'name' => "Guest {$idx}",
            ]);

            $res->assertStatus(201)
                ->assertJsonPath('data.guests', $guestValue);
        }

        // Advance clock past the 1-minute rate-limit window before testing invalid guest values
        Carbon::setTestNow(Carbon::now()->addMinutes(2));

        foreach (['0', '7', '8', '10+', 'two', ''] as $invalidGuest) {
            $this->postJson('/api/reservations', [
                'restaurant_id' => 'okiru-ramen',
                'date' => '2026-11-25',
                'time' => '18:00',
                'guests' => $invalidGuest,
                'name' => 'Invalid Guest Test',
            ])
                ->assertStatus(422)
                ->assertJsonValidationErrors(['guests']);
        }
    }

    public function test_creation_rejects_disabled_unknown_or_invalid_inputs_and_enforces_jakarta_hours(): void
    {
        $this->seed(RestaurantSeeder::class);

        // 1. Disabled restaurant (Burger King Ijen Besar Malang)
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'burger-king-ijen-besar-malang',
            'date' => '2026-11-20',
            'time' => '12:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['restaurant_id']);

        // 2. Unknown restaurant
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'unknown-malang-cafe',
            'date' => '2026-11-20',
            'time' => '12:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['restaurant_id']);

        // 3. Invalid phone (< 6 digits, bad characters, > 30 chars)
        foreach (['12345', 'abc-def-ghij', str_repeat('1', 31)] as $badPhone) {
            $this->postJson('/api/reservations', [
                'restaurant_id' => 'okiru-ramen',
                'date' => '2026-11-20',
                'time' => '18:00',
                'guests' => '2',
                'name' => 'Budi',
                'phone' => $badPhone,
            ])
                ->assertStatus(422)
                ->assertJsonValidationErrors(['phone']);
        }

        // 4. Excessive name (> 100), empty name, and excessive notes (> 500)
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-20',
            'time' => '18:00',
            'guests' => '2',
            'name' => str_repeat('A', 101),
            'notes' => str_repeat('N', 501),
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'notes']);

        // 5. Invalid calendar date & invalid time
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-02-30',
            'time' => '25:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['date', 'time']);

        // 6. Same-day past time (11:00 when clock is 12:00 WIB) & insufficient lead time (12:15 WIB)
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-17',
            'time' => '11:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['time']);

        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-17',
            'time' => '12:15',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['time']);

        // 7. Outside opening hours (Okiru opens 10:00 – 22:00)
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-20',
            'time' => '09:30',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['time']);

        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-20',
            'time' => '22:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['time']);

        // 8. Empty opening hours & Closed day rejected
        $custom = Restaurant::create([
            'slug' => 'custom-dining-malang',
            'name' => 'Custom Dining Malang',
            'category' => 'Indonesian Food',
            'location' => 'Jl. Bandung No. 20, Klojen, Kota Malang',
            'latitude' => -7.9615,
            'longitude' => 112.6235,
            'reservation_enabled' => true,
            'hours' => [],
        ]);

        $this->postJson('/api/reservations', [
            'restaurant_id' => $custom->slug,
            'date' => '2026-11-20',
            'time' => '18:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['date']);

        $custom->update([
            'hours' => [
                'Friday' => 'Closed',
                'Saturday' => '10:00 — 22:00',
            ],
        ]);

        // 2026-11-20 is Friday (Closed)
        $this->postJson('/api/reservations', [
            'restaurant_id' => $custom->slug,
            'date' => '2026-11-20',
            'time' => '18:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['date']);

        // 9. Asia/Jakarta midnight rollover: 2026-11-17 20:00 UTC === 2026-11-18 03:00 WIB
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 20, 0, 0, 'UTC'));
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-17',
            'time' => '21:00',
            'guests' => '2',
            'name' => 'Budi',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['date']);
    }

    public function test_retrieval_lookup_and_public_endpoint_security_controls(): void
    {
        $this->seed(RestaurantSeeder::class);

        $createRes = $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-22',
            'time' => '19:00',
            'guests' => '3',
            'name' => 'Dewi Lestari',
        ])->assertStatus(201);

        $code = (string) $createRes->json('data.booking_code');
        $token = (string) $createRes->json('data.access_token');
        $dbId = (int) Reservation::where('booking_code', $code)->value('id');

        // Missing token -> 404
        $this->getJson("/api/reservations/{$code}")
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESERVATION_NOT_FOUND');

        // Incorrect token -> uniform 404
        $this->getJson("/api/reservations/{$code}", [
            'X-Reservation-Token' => 'invalid-secret-token-value',
        ])
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESERVATION_NOT_FOUND');

        // Numeric database ID cannot be used as public lookup capability even with valid token
        $this->getJson("/api/reservations/{$dbId}", [
            'X-Reservation-Token' => $token,
        ])
            ->assertStatus(404)
            ->assertJsonPath('code', 'RESERVATION_NOT_FOUND');

        // Correct token retrieves reservation without exposing access_token or access_token_hash
        $showRes = $this->getJson("/api/reservations/{$code}", [
            'X-Reservation-Token' => $token,
        ]);

        $showRes->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.booking_code', $code)
            ->assertJsonPath('data.name', 'Dewi Lestari')
            ->assertJsonMissingPath('data.access_token')
            ->assertJsonMissingPath('data.access_token_hash');

        // Batch lookup verifies each credential pair and omits unmatched entries
        $lookupRes = $this->postJson('/api/reservations/lookup', [
            'credentials' => [
                ['booking_code' => $code, 'access_token' => $token],
                ['booking_code' => $code, 'access_token' => str_repeat('a', 64)],
                ['booking_code' => 'BM-261122-ZZZZZZ', 'access_token' => $token],
            ],
        ]);

        $lookupRes->assertStatus(200)
            ->assertJsonPath('count', 1)
            ->assertJsonPath('data.0.booking_code', $code)
            ->assertJsonMissingPath('data.0.access_token_hash');

        // Unfiltered GET /api/reservations collection and public admin mutations are unavailable
        $this->getJson('/api/reservations')->assertStatus(405);
        $this->patchJson("/api/reservations/{$code}", ['status' => 'confirmed'])->assertStatus(405);
        $this->putJson("/api/reservations/{$code}", ['status' => 'confirmed'])->assertStatus(405);
        $this->deleteJson("/api/reservations/{$code}")->assertStatus(405);
        $this->postJson("/api/reservations/{$code}/confirm")->assertStatus(404);
        $this->postJson("/api/reservations/{$code}/reject")->assertStatus(404);
    }

    public function test_idempotency_key_and_missing_idempotency_key_duplicate_handling(): void
    {
        $this->seed(RestaurantSeeder::class);

        $payload = [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-24',
            'time' => '18:30',
            'guests' => '2',
            'name' => 'Hendra Wijaya',
            'phone' => '081234567890',
            'idempotency_key' => 'idem-key-2026-001',
        ];

        $first = $this->postJson('/api/reservations', $payload)->assertStatus(201);
        $bookingCode = (string) $first->json('data.booking_code');
        $plainToken = (string) $first->json('data.access_token');

        $this->assertDatabaseCount('reservations', 1);

        // 1. Replay with same idempotency_key without token -> 409 IDEMPOTENCY_KEY_REPLAYED, no duplicate created
        $replayNoToken = $this->postJson('/api/reservations', $payload);
        $replayNoToken->assertStatus(409)
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_REPLAYED')
            ->assertJsonPath('booking_code', $bookingCode)
            ->assertJsonMissingPath('data.access_token');

        $this->assertDatabaseCount('reservations', 1);

        // 2. Replay with same idempotency_key AND valid X-Reservation-Token -> 200 OK idempotent replay
        $replayWithToken = $this->postJson('/api/reservations', $payload, [
            'X-Reservation-Token' => $plainToken,
        ]);
        $replayWithToken->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('idempotent_replay', true)
            ->assertJsonPath('data.booking_code', $bookingCode);

        $this->assertDatabaseCount('reservations', 1);

        // 3. Reusing same idempotency_key with different payload -> 409 IDEMPOTENCY_KEY_PAYLOAD_MISMATCH
        $mismatch = array_merge($payload, ['guests' => '5']);
        $this->postJson('/api/reservations', $mismatch)
            ->assertStatus(409)
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH');

        $this->assertDatabaseCount('reservations', 1);

        // 4. Same idempotency_key across a DIFFERENT restaurant succeeds (scoped to restaurant_id + idempotency_key)
        $crossRestaurantPayload = array_merge($payload, [
            'restaurant_id' => 'dialogi-signature-malang',
        ]);
        $crossRes = $this->postJson('/api/reservations', $crossRestaurantPayload);
        $crossRes->assertStatus(201)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.restaurant.slug', 'dialogi-signature-malang');
        $this->assertNotSame($bookingCode, $crossRes->json('data.booking_code'));
        $this->assertDatabaseCount('reservations', 2);

        // Reusing same idempotency_key on the second restaurant with mismatched payload -> 409 IDEMPOTENCY_KEY_PAYLOAD_MISMATCH
        $crossMismatch = array_merge($crossRestaurantPayload, ['guests' => '5']);
        $this->postJson('/api/reservations', $crossMismatch)
            ->assertStatus(409)
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH');
        $this->assertDatabaseCount('reservations', 2);

        // 5. Missing idempotency_key: duplicate active booking for identical slot + guest is blocked (409)
        $noKeyPayload = [
            'restaurant_id' => 'dialogi-signature-malang',
            'date' => '2026-11-24',
            'time' => '19:30',
            'guests' => '4',
            'name' => 'Citra Dewi',
            'phone' => '081299998888',
        ];

        $this->postJson('/api/reservations', $noKeyPayload)->assertStatus(201);
        $this->assertDatabaseCount('reservations', 3);

        $this->postJson('/api/reservations', $noKeyPayload)
            ->assertStatus(409)
            ->assertJsonPath('code', 'DUPLICATE_ACTIVE_RESERVATION');

        $this->assertDatabaseCount('reservations', 3);
    }

    public function test_guest_cancellation_lifecycle_and_terminal_state_enforcement(): void
    {
        $this->seed(RestaurantSeeder::class);

        $createRes = $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-26',
            'time' => '20:00',
            'guests' => '2',
            'name' => 'Bayu Pratama',
        ])->assertStatus(201);

        $code = (string) $createRes->json('data.booking_code');
        $token = (string) $createRes->json('data.access_token');

        // 1. Invalid token cannot cancel
        $this->postJson("/api/reservations/{$code}/cancel", [
            'reason' => 'Unauthorized attempt',
        ], [
            'X-Reservation-Token' => 'wrong-token',
        ])->assertStatus(404);

        $this->assertSame(
            ReservationStatus::Pending,
            Reservation::where('booking_code', $code)->firstOrFail()->status
        );

        // 2. Valid token cancels pending reservation, records timestamp & actor, preserves record
        $cancelRes = $this->postJson("/api/reservations/{$code}/cancel", [
            'reason' => 'Schedule conflict',
        ], [
            'X-Reservation-Token' => $token,
        ]);

        $cancelRes->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('data.booking_code', $code)
            ->assertJsonPath('data.status', 'cancelled')
            ->assertJsonPath('data.cancelled_by', 'guest')
            ->assertJsonPath('data.cancellation_reason', 'Schedule conflict')
            ->assertJsonMissingPath('data.access_token_hash');

        $record = Reservation::where('booking_code', $code)->first();
        $this->assertNotNull($record, 'Cancelled reservation must remain persisted in database.');
        $this->assertSame(ReservationStatus::Cancelled, $record->status);
        $this->assertSame('guest', $record->cancelled_by);
        $this->assertNotNull($record->cancelled_at);
        $firstCancelledAt = $record->cancelled_at->toIso8601String();

        // 3. Repeated cancellation is deterministic (409 INVALID_STATUS_TRANSITION) and preserves original metadata
        Carbon::setTestNow(Carbon::now()->addMinutes(10));
        $this->postJson("/api/reservations/{$code}/cancel", [
            'reason' => 'Second cancel attempt',
        ], [
            'X-Reservation-Token' => $token,
        ])
            ->assertStatus(409)
            ->assertJsonPath('code', 'INVALID_STATUS_TRANSITION')
            ->assertJsonPath('data.status', 'cancelled')
            ->assertJsonPath('data.cancelled_at', $firstCancelledAt);

        // 4. Non-pending states (confirmed, rejected, completed, no_show) cannot be cancelled via guest endpoint
        foreach ([
            ReservationStatus::Confirmed,
            ReservationStatus::Rejected,
            ReservationStatus::Completed,
            ReservationStatus::NoShow,
        ] as $idx => $state) {
            $okiru = Restaurant::findByIdentifier('okiru-ramen');
            $pair = Reservation::createPendingForGuest($okiru, [
                'date' => '2026-11-27',
                'time' => sprintf('1%d:30', $idx + 2),
                'guests' => '2',
                'name' => "State Test {$state->value}",
            ]);
            $resModel = $pair['reservation'];
            $resModel->status = $state;
            $resModel->save();

            $this->postJson("/api/reservations/{$resModel->booking_code}/cancel", [], [
                'X-Reservation-Token' => $pair['access_token'],
            ])
                ->assertStatus(409)
                ->assertJsonPath('code', 'INVALID_STATUS_TRANSITION')
                ->assertJsonPath('data.status', $state->value);
        }
    }

    public function test_reservation_creation_rate_limiter_enforces_threshold(): void
    {
        $this->seed(RestaurantSeeder::class);
        RateLimiter::clear('reservations-create');

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $dialoogi = Restaurant::findByIdentifier('dialogi-signature-malang');
        $this->assertNotNull($okiru);
        $this->assertNotNull($dialoogi);

        // 1. 10 requests using the restaurant slug ('okiru-ramen') are allowed
        for ($i = 1; $i <= 10; $i++) {
            $this->postJson('/api/reservations', [
                'restaurant_id' => 'okiru-ramen',
                'date' => '2026-11-28',
                'time' => sprintf('1%d:00', $i % 9 + 1),
                'guests' => '2',
                'name' => "Rate Limit Guest {$i}",
                'idempotency_key' => "rate-limit-key-{$i}",
            ])->assertStatus(201);
        }

        // 2. 11th request using the SAME restaurant's numeric database ID shares the canonical bucket and is throttled (429)
        $this->postJson('/api/reservations', [
            'restaurant_id' => (string) $okiru->id,
            'date' => '2026-11-28',
            'time' => '20:30',
            'guests' => '2',
            'name' => 'Rate Limit Guest 11 Numeric ID',
            'idempotency_key' => 'rate-limit-key-11-numeric',
        ])
            ->assertStatus(429)
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');

        // 3. Different restaurants retain separate per-restaurant buckets (while under the 20/min global cap)
        $this->postJson('/api/reservations', [
            'restaurant_id' => (string) $dialoogi->id,
            'date' => '2026-11-28',
            'time' => '18:00',
            'guests' => '2',
            'name' => 'Dialoogi Separate Bucket Guest',
            'idempotency_key' => 'rate-limit-dialoogi-separate-1',
        ])->assertStatus(201);
    }

    public function test_api_enforces_second_precision_lead_time_overnight_spillover_and_race_recovery(): void
    {
        $this->seed(RestaurantSeeder::class);

        // 1. Second-precision 30-minute lead time enforcement on POST /api/reservations
        // Slot: 2026-11-17 at 15:00 WIB
        // 29m 59s ahead (14:30:01 WIB) -> 422
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 14, 30, 1, 'Asia/Jakarta'));
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-17',
            'time' => '15:00',
            'guests' => '2',
            'name' => 'Lead Time 29m59s',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['time']);

        // 30m 00s ahead (14:30:00 WIB) -> 201
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 14, 30, 0, 'Asia/Jakarta'));
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-17',
            'time' => '15:00',
            'guests' => '2',
            'name' => 'Lead Time 30m00s',
        ])->assertStatus(201);

        // 30m 01s ahead (14:29:59 WIB) -> 201
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 14, 29, 59, 'Asia/Jakarta'));
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-17',
            'time' => '15:00',
            'guests' => '3',
            'name' => 'Lead Time 30m01s',
        ])->assertStatus(201);

        // 2. Overnight hours spillover via API
        $nightOwl = Restaurant::findByIdentifier('dialogi-signature-malang');
        $this->assertNotNull($nightOwl);
        $nightOwl->update([
            'reservation_enabled' => true,
            'hours' => [
                'Friday' => '10:00 - 22:00',
                'Saturday' => '18:00 – 02:00',
                'Sunday' => 'Closed',
            ],
        ]);

        // Saturday 01:15 (no Friday overnight spillover; before Saturday 18:00 open) -> 422
        $this->postJson('/api/reservations', [
            'restaurant_id' => $nightOwl->slug,
            'date' => '2026-11-21',
            'time' => '01:15',
            'guests' => '2',
            'name' => 'Early Saturday Guest',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['time']);

        // Sunday 00:30 (spillover from Saturday 18:00 – 02:00 even though Sunday is Closed) -> 201
        $this->postJson('/api/reservations', [
            'restaurant_id' => $nightOwl->slug,
            'date' => '2026-11-22',
            'time' => '00:30',
            'guests' => '2',
            'name' => 'Overnight Sunday Guest',
        ])->assertStatus(201);

        // Sunday 02:00 (exact closing boundary of Saturday spillover; Sunday is Closed) -> 422 on date
        $this->postJson('/api/reservations', [
            'restaurant_id' => $nightOwl->slug,
            'date' => '2026-11-22',
            'time' => '02:00',
            'guests' => '2',
            'name' => 'Boundary Sunday Guest',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['date']);

        // 3. Unique-constraint race recovery on (restaurant_id, idempotency_key)
        Carbon::setTestNow(Carbon::now()->addMinutes(5));
        $raceKey = 'concurrent-race-key-2026';
        $intercepted = false;

        Reservation::creating(function (Reservation $incoming) use (&$intercepted, $nightOwl, $raceKey): void {
            if (! $intercepted && $incoming->idempotency_key === $raceKey) {
                $intercepted = true;
                // Simulate concurrent winner inserting identical (restaurant_id, idempotency_key) right before our INSERT
                \Illuminate\Support\Facades\DB::table('reservations')->insert([
                    'booking_code' => 'BM-20261121-RACE01',
                    'access_token_hash' => hash('sha256', 'winner-secret-token'),
                    'restaurant_id' => $nightOwl->id,
                    'user_id' => null,
                    'guest_name' => 'Concurrent Winner',
                    'guest_phone' => '081277776666',
                    'guest_email' => 'winner@example.com',
                    'reservation_date' => '2026-11-21',
                    'reservation_time' => '21:00',
                    'party_size_code' => '2',
                    'notes' => null,
                    'status' => ReservationStatus::Pending->value,
                    'status_note' => null,
                    'idempotency_key' => $raceKey,
                    'restaurant_name_snapshot' => $nightOwl->name,
                    'created_at' => now()->toDateTimeString(),
                    'updated_at' => now()->toDateTimeString(),
                ]);
            }
        });

        $raceResponse = $this->postJson('/api/reservations', [
            'restaurant_id' => $nightOwl->slug,
            'date' => '2026-11-21',
            'time' => '21:00',
            'guests' => '2',
            'name' => 'Concurrent Winner',
            'phone' => '081277776666',
            'email' => 'winner@example.com',
            'idempotency_key' => $raceKey,
        ]);

        $raceResponse->assertStatus(409)
            ->assertJsonPath('status', 'error')
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_REPLAYED')
            ->assertJsonPath('booking_code', 'BM-20261121-RACE01')
            ->assertJsonMissingPath('data.access_token');

        $this->assertSame(
            1,
            Reservation::where('restaurant_id', $nightOwl->id)->where('idempotency_key', $raceKey)->count()
        );
    }

    public function test_idempotency_replay_precedes_availability_revalidation_when_slot_passes_or_restaurant_disabled(): void
    {
        $this->seed(RestaurantSeeder::class);

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $this->assertNotNull($okiru);

        $payload = [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-20',
            'time' => '18:00',
            'guests' => '2',
            'name' => 'Alya Prameswari',
            'phone' => '081233334444',
            'email' => 'alya@example.com',
            'notes' => 'Near counter',
            'idempotency_key' => 'post-cutoff-idem-key-01',
        ];

        // 1. Initial creation at 2026-11-17 12:00 WIB succeeds (201)
        $initial = $this->postJson('/api/reservations', $payload);
        $initial->assertStatus(201);
        $bookingCode = (string) $initial->json('data.booking_code');
        $plainToken = (string) $initial->json('data.access_token');
        $this->assertNotEmpty($bookingCode);
        $this->assertNotEmpty($plainToken);
        $this->assertDatabaseCount('reservations', 1);

        // 2. Advance clock AFTER the reservation date/time has passed (2026-11-21 12:00 WIB > 2026-11-20 18:00 WIB)
        Carbon::setTestNow(Carbon::create(2026, 11, 21, 12, 0, 0, 'Asia/Jakarta'));

        // 2a. Retry after reservation time passed WITH valid X-Reservation-Token -> 200 OK idempotent replay
        $this->postJson('/api/reservations', $payload, [
            'X-Reservation-Token' => $plainToken,
        ])
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('idempotent_replay', true)
            ->assertJsonPath('data.booking_code', $bookingCode)
            ->assertJsonMissingPath('data.access_token');

        // 2b. Retry after reservation time passed WITHOUT valid token -> 409 IDEMPOTENCY_KEY_REPLAYED (not 422 past date)
        $this->postJson('/api/reservations', $payload)
            ->assertStatus(409)
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_REPLAYED')
            ->assertJsonPath('booking_code', $bookingCode)
            ->assertJsonMissingPath('data.access_token');

        // 2c. Retry after reservation time passed with changed payload -> 409 IDEMPOTENCY_KEY_PAYLOAD_MISMATCH
        $this->postJson('/api/reservations', array_merge($payload, ['guests' => '4']))
            ->assertStatus(409)
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH');

        $this->assertDatabaseCount('reservations', 1);

        // 3. Disable online reservations on the restaurant
        $okiru->update(['reservation_enabled' => false]);

        // 3a. Retry after reservation_enabled becomes false WITH valid token -> 200 OK idempotent replay
        $this->postJson('/api/reservations', $payload, [
            'X-Reservation-Token' => $plainToken,
        ])
            ->assertStatus(200)
            ->assertJsonPath('status', 'success')
            ->assertJsonPath('idempotent_replay', true)
            ->assertJsonPath('data.booking_code', $bookingCode)
            ->assertJsonMissingPath('data.access_token');

        // 3b. Retry after reservation_enabled becomes false WITHOUT valid token -> 409 IDEMPOTENCY_KEY_REPLAYED
        $this->postJson('/api/reservations', $payload)
            ->assertStatus(409)
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_REPLAYED')
            ->assertJsonPath('booking_code', $bookingCode);

        // 3c. Retry after reservation_enabled becomes false with changed payload -> 409 IDEMPOTENCY_KEY_PAYLOAD_MISMATCH
        $this->postJson('/api/reservations', array_merge($payload, ['notes' => 'Tampered notes']))
            ->assertStatus(409)
            ->assertJsonPath('code', 'IDEMPOTENCY_KEY_PAYLOAD_MISMATCH');

        // 3d. Structural validation is NOT weakened even when an existing idempotency_key is supplied
        $this->postJson('/api/reservations', array_merge($payload, ['guests' => '99']))
            ->assertStatus(422)
            ->assertJsonValidationErrors(['guests']);

        // 3e. New booking (fresh idempotency_key) after reservation_enabled becomes false remains rejected (422)
        $this->postJson('/api/reservations', array_merge($payload, [
            'date' => '2026-11-25',
            'time' => '18:00',
            'idempotency_key' => 'fresh-key-while-disabled',
        ]))
            ->assertStatus(422)
            ->assertJsonValidationErrors(['restaurant_id']);

        $this->assertDatabaseCount('reservations', 1);
    }

    public function test_transaction_time_availability_revalidation_and_narrow_db_exception_handling(): void
    {
        $this->seed(RestaurantSeeder::class);

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $this->assertNotNull($okiru);

        // 1. Stale pre-transaction lead-time validation is caught inside DB::transaction()
        // Pre-validation runs at 14:30:00 WIB (exact 30m 00s lead time for 15:00 slot -> passes StoreReservationRequest).
        // When Restaurant::whereKey(...)->lockForUpdate()->first() executes inside DB::transaction(),
        // clock advances by 1 second to 14:30:01 WIB (29m 59s lead time -> rejected inside transaction!).
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 14, 30, 0, 'Asia/Jakarta'));

        $retrieveCount = 0;
        Restaurant::retrieved(function (Restaurant $retrieved) use (&$retrieveCount, $okiru): void {
            if ($retrieved->id === $okiru->id) {
                $retrieveCount++;
                // 1st retrieve is StoreReservationRequest::after(); 2nd retrieve is controller lockForUpdate()
                if ($retrieveCount === 2) {
                    Carbon::setTestNow(Carbon::create(2026, 11, 17, 14, 30, 1, 'Asia/Jakarta'));
                }
            }
        });

        $staleClockRes = $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-17',
            'time' => '15:00',
            'guests' => '2',
            'name' => 'Stale Clock Guest',
            'idempotency_key' => 'stale-clock-key-01',
        ]);

        $staleClockRes->assertStatus(422)
            ->assertJsonPath('code', 'INSUFFICIENT_LEAD_TIME')
            ->assertJsonValidationErrors(['time']);

        $this->assertDatabaseCount('reservations', 0);

        // 2. Narrow database exception recovery: unrelated unique violation (e.g. booking_code conflict)
        // must NOT be masked as an idempotent replay or payload mismatch response.
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 12, 0, 0, 'Asia/Jakarta'));

        // Seed an existing reservation with a different idempotency_key and booking_code 'BM-261125-COLLID'
        \Illuminate\Support\Facades\DB::table('reservations')->insert([
            'booking_code' => 'BM-261125-COLLID',
            'access_token_hash' => hash('sha256', 'unrelated-seed-token'),
            'restaurant_id' => $okiru->id,
            'user_id' => null,
            'guest_name' => 'Existing Seed Guest',
            'guest_phone' => '081200001111',
            'guest_email' => null,
            'reservation_date' => '2026-11-25',
            'reservation_time' => '18:00',
            'party_size_code' => '2',
            'notes' => null,
            'status' => ReservationStatus::Pending->value,
            'status_note' => null,
            'idempotency_key' => 'seed-other-key',
            'restaurant_name_snapshot' => $okiru->name,
            'created_at' => now()->toDateTimeString(),
            'updated_at' => now()->toDateTimeString(),
        ]);

        $forceBookingCodeCollision = true;
        Reservation::creating(function (Reservation $incoming) use (&$forceBookingCodeCollision): void {
            if ($forceBookingCodeCollision && $incoming->idempotency_key === 'unrelated-db-err-key') {
                $forceBookingCodeCollision = false;
                // Force a UNIQUE constraint violation on booking_code (NOT restaurant_id + idempotency_key)
                $incoming->booking_code = 'BM-261125-COLLID';
            }
        });

        $unrelatedFailureRes = $this->postJson('/api/reservations', [
            'restaurant_id' => 'okiru-ramen',
            'date' => '2026-11-25',
            'time' => '19:30',
            'guests' => '2',
            'name' => 'Unrelated DB Failure Guest',
            'idempotency_key' => 'unrelated-db-err-key',
        ]);

        // Must return 500 (unhandled database exception) rather than a false 200/409 idempotency response
        $unrelatedFailureRes->assertStatus(500);
        $this->assertDatabaseCount('reservations', 1);
    }

    public function test_rate_limiters_for_global_create_show_lookup_and_cancel_endpoints(): void
    {
        $this->seed(RestaurantSeeder::class);
        Carbon::setTestNow(Carbon::create(2026, 11, 17, 10, 0, 0, 'Asia/Jakarta'));

        // Create one seed reservation for show/lookup/cancel rate-limit testing
        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $created = Reservation::createPendingForGuest($okiru, [
            'date' => '2026-11-28',
            'time' => '18:00',
            'guests' => '2',
            'name' => 'Limiter Seed Guest',
        ]);
        $code = $created['reservation']->booking_code;
        $token = $created['access_token'];

        // 1. Global per-IP create cap (20/minute across different restaurants)
        for ($i = 1; $i <= 10; $i++) {
            $this->postJson('/api/reservations', [
                'restaurant_id' => 'okiru-ramen',
                'date' => '2026-11-28',
                'time' => '19:00',
                'guests' => '2',
                'name' => "Okiru Batch {$i}",
                'idempotency_key' => "global-cap-okiru-{$i}",
            ])->assertStatus(201);
        }

        for ($i = 1; $i <= 10; $i++) {
            $this->postJson('/api/reservations', [
                'restaurant_id' => 'dialogi-signature-malang',
                'date' => '2026-11-28',
                'time' => '19:00',
                'guests' => '2',
                'name' => "Dialoogi Batch {$i}",
                'idempotency_key' => "global-cap-dialoogi-{$i}",
            ])->assertStatus(201);
        }

        // 21st create request from the same IP within 1 minute (even on a 3rd restaurant) hits the 20/min per-IP cap
        $this->postJson('/api/reservations', [
            'restaurant_id' => 'javanine-resto-malang',
            'date' => '2026-11-28',
            'time' => '19:00',
            'guests' => '2',
            'name' => 'Global Cap 21st Guest',
            'idempotency_key' => 'global-cap-javanine-21',
        ])
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');

        // 2. Show endpoint rate limiter: 30/minute per IP
        for ($i = 1; $i <= 30; $i++) {
            $this->getJson("/api/reservations/{$code}", [
                'X-Reservation-Token' => $token,
            ])->assertStatus(200);
        }

        $this->getJson("/api/reservations/{$code}", [
            'X-Reservation-Token' => $token,
        ])
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');

        // 3. Lookup endpoint rate limiter: 20/minute per IP
        for ($i = 1; $i <= 20; $i++) {
            $this->postJson('/api/reservations/lookup', [
                'credentials' => [
                    ['booking_code' => $code, 'access_token' => $token],
                ],
            ])->assertStatus(200);
        }

        $this->postJson('/api/reservations/lookup', [
            'credentials' => [
                ['booking_code' => $code, 'access_token' => $token],
            ],
        ])
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');

        // 4. Cancel endpoint rate limiter: 10/minute per IP
        for ($i = 1; $i <= 10; $i++) {
            $this->postJson("/api/reservations/{$code}/cancel", [], [
                'X-Reservation-Token' => 'invalid-token-for-limiter-test',
            ])->assertStatus(404);
        }

        $this->postJson("/api/reservations/{$code}/cancel", [], [
            'X-Reservation-Token' => 'invalid-token-for-limiter-test',
        ])
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');
    }
}
