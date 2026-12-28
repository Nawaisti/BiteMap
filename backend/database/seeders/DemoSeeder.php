<?php

namespace Database\Seeders;

use App\Enums\ReservationStatus;
use App\Enums\UserRole;
use App\Models\Reservation;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;

class DemoSeeder extends Seeder
{
    /**
     * Seed non-production demo accounts and sample reservations cleanly without requiring
     * extra .env variables so `php artisan migrate:fresh --seed` works out of the box.
     */
    public function run(): void
    {
        if (app()->isProduction()) {
            return;
        }

        $okiru = Restaurant::findByIdentifier('okiru-ramen');
        $dialogi = Restaurant::findByIdentifier('dialogi-signature-malang');

        if ($okiru === null) {
            return;
        }

        $admin = $this->seedAccountIfAbsent(
            email: 'admin@bitemap.test',
            name: 'Admin BiteMap',
            role: UserRole::Admin,
            restaurantId: null
        );

        $this->seedAccountIfAbsent(
            email: 'staff@bitemap.test',
            name: 'Staff Okiru Ramen',
            role: UserRole::Staff,
            restaurantId: (int) $okiru->id
        );

        $customer = $this->seedAccountIfAbsent(
            email: 'user@bitemap.test',
            name: 'Nadia Putri',
            role: UserRole::Customer,
            restaurantId: null
        );

        $todayJakarta = Carbon::now('Asia/Jakarta');

        $sampleReservations = [
            [
                'booking_code' => 'BM-261228-DEMO01',
                'token_seed' => 'bitemap-demo-token-01',
                'restaurant' => $okiru,
                'user_id' => $customer->id,
                'guest_name' => 'Nadia Putri',
                'guest_phone' => '+62 812-3456-7890',
                'guest_email' => 'user@bitemap.test',
                'reservation_date' => $todayJakarta->copy()->addDays(1)->format('Y-m-d'),
                'reservation_time' => '19:00',
                'party_size_code' => '2',
                'notes' => 'Meja dekat jendela lampion chochin.',
                'status' => ReservationStatus::Pending,
                'status_note' => null,
                'confirmed_at' => null,
                'cancelled_at' => null,
                'cancelled_by' => null,
                'cancellation_reason' => null,
                'idempotency_key' => 'seed-demo-01',
            ],
            [
                'booking_code' => 'BM-261228-DEMO02',
                'token_seed' => 'bitemap-demo-token-02',
                'restaurant' => $okiru,
                'user_id' => $customer->id,
                'guest_name' => 'Rhiwugha Dwi',
                'guest_phone' => '+62 813-5566-1122',
                'guest_email' => 'rhiwugha@example.com',
                'reservation_date' => $todayJakarta->copy()->addDays(2)->format('Y-m-d'),
                'reservation_time' => '18:30',
                'party_size_code' => '4',
                'notes' => 'Pesan area tenang untuk makan malam.',
                'status' => ReservationStatus::Confirmed,
                'status_note' => 'Meja pojok tatami telah disiapkan.',
                'confirmed_at' => $todayJakarta->copy()->subHours(3),
                'cancelled_at' => null,
                'cancelled_by' => null,
                'cancellation_reason' => null,
                'idempotency_key' => 'seed-demo-02',
            ],
            [
                'booking_code' => 'BM-261228-DEMO03',
                'token_seed' => 'bitemap-demo-token-03',
                'restaurant' => $okiru,
                'user_id' => null,
                'guest_name' => 'Budi Santoso',
                'guest_phone' => '+62 857-9001-2233',
                'guest_email' => null,
                'reservation_date' => $todayJakarta->copy()->addDays(3)->format('Y-m-d'),
                'reservation_time' => '20:00',
                'party_size_code' => '3',
                'notes' => 'Tambahan kursi anak jika tersedia.',
                'status' => ReservationStatus::Pending,
                'status_note' => null,
                'confirmed_at' => null,
                'cancelled_at' => null,
                'cancelled_by' => null,
                'cancellation_reason' => null,
                'idempotency_key' => 'seed-demo-03',
            ],
            [
                'booking_code' => 'BM-261228-DEMO04',
                'token_seed' => 'bitemap-demo-token-04',
                'restaurant' => $okiru,
                'user_id' => $customer->id,
                'guest_name' => 'Nawa Istiqomah',
                'guest_phone' => '+62 821-7788-4455',
                'guest_email' => 'user@bitemap.test',
                'reservation_date' => $todayJakarta->copy()->subDays(2)->format('Y-m-d'),
                'reservation_time' => '19:30',
                'party_size_code' => '2',
                'notes' => 'Sesi makan malam ramen paitan.',
                'status' => ReservationStatus::Completed,
                'status_note' => 'Tamu telah check-in di restoran.',
                'confirmed_at' => $todayJakarta->copy()->subDays(3),
                'cancelled_at' => null,
                'cancelled_by' => null,
                'cancellation_reason' => null,
                'idempotency_key' => 'seed-demo-04',
            ],
            [
                'booking_code' => 'BM-261228-DEMO05',
                'token_seed' => 'bitemap-demo-token-05',
                'restaurant' => $okiru,
                'user_id' => null,
                'guest_name' => 'Dimas Pratama',
                'guest_phone' => '+62 819-3344-5566',
                'guest_email' => null,
                'reservation_date' => $todayJakarta->copy()->subDays(4)->format('Y-m-d'),
                'reservation_time' => '13:00',
                'party_size_code' => '2',
                'notes' => null,
                'status' => ReservationStatus::NoShow,
                'status_note' => 'Melewati batas waktu toleransi kedatangan.',
                'confirmed_at' => $todayJakarta->copy()->subDays(5),
                'cancelled_at' => null,
                'cancelled_by' => null,
                'cancellation_reason' => null,
                'idempotency_key' => 'seed-demo-05',
            ],
            [
                'booking_code' => 'BM-261228-DEMO06',
                'token_seed' => 'bitemap-demo-token-06',
                'restaurant' => $dialogi ?? $okiru,
                'user_id' => $customer->id,
                'guest_name' => 'Ayu Lestari',
                'guest_phone' => '+62 811-2233-6677',
                'guest_email' => 'ayu.lestari@example.com',
                'reservation_date' => $todayJakarta->copy()->addDays(1)->format('Y-m-d'),
                'reservation_time' => '15:00',
                'party_size_code' => '4',
                'notes' => 'Meeting kecil dengan stopkontak dekat meja.',
                'status' => ReservationStatus::Confirmed,
                'status_note' => 'Meja indoor lantai 1 dikonfirmasi.',
                'confirmed_at' => $todayJakarta->copy()->subHours(2),
                'cancelled_at' => null,
                'cancelled_by' => null,
                'cancellation_reason' => null,
                'idempotency_key' => 'seed-demo-06',
            ],
            [
                'booking_code' => 'BM-261228-DEMO07',
                'token_seed' => 'bitemap-demo-token-07',
                'restaurant' => $dialogi ?? $okiru,
                'user_id' => null,
                'guest_name' => 'Fajar Nugroho',
                'guest_phone' => '+62 852-6677-8899',
                'guest_email' => null,
                'reservation_date' => $todayJakarta->copy()->addDays(2)->format('Y-m-d'),
                'reservation_time' => '19:30',
                'party_size_code' => '7+',
                'notes' => 'Reservasi rombongan 10 orang.',
                'status' => ReservationStatus::Rejected,
                'status_note' => 'Kapasitas area utama penuh pada jam tersebut.',
                'confirmed_at' => null,
                'cancelled_at' => $todayJakarta->copy()->subHours(1),
                'cancelled_by' => 'staff',
                'cancellation_reason' => 'Kapasitas meja besar penuh.',
                'idempotency_key' => 'seed-demo-07',
            ],
            [
                'booking_code' => 'BM-261228-DEMO08',
                'token_seed' => 'bitemap-demo-token-08',
                'restaurant' => $dialogi ?? $okiru,
                'user_id' => $admin->id,
                'guest_name' => 'Siti Rahmawati',
                'guest_phone' => '+62 818-4433-2211',
                'guest_email' => null,
                'reservation_date' => $todayJakarta->copy()->addDays(4)->format('Y-m-d'),
                'reservation_time' => '16:00',
                'party_size_code' => '2',
                'notes' => 'Perubahan jadwal pribadi.',
                'status' => ReservationStatus::Cancelled,
                'status_note' => 'Dibatalkan oleh tamu sebelum konfirmasi.',
                'confirmed_at' => null,
                'cancelled_at' => $todayJakarta->copy()->subMinutes(45),
                'cancelled_by' => 'guest',
                'cancellation_reason' => 'Perubahan agenda tamu.',
                'idempotency_key' => 'seed-demo-08',
            ],
        ];

        foreach ($sampleReservations as $row) {
            /** @var Restaurant $rest */
            $rest = $row['restaurant'];

            Reservation::updateOrCreate(
                ['booking_code' => $row['booking_code']],
                [
                    'access_token_hash' => hash('sha256', $row['token_seed']),
                    'restaurant_id' => (int) $rest->id,
                    'user_id' => $row['user_id'],
                    'guest_name' => $row['guest_name'],
                    'guest_phone' => $row['guest_phone'],
                    'guest_email' => $row['guest_email'],
                    'reservation_date' => $row['reservation_date'],
                    'reservation_time' => $row['reservation_time'],
                    'party_size_code' => $row['party_size_code'],
                    'notes' => $row['notes'],
                    'status' => $row['status'],
                    'status_note' => $row['status_note'],
                    'idempotency_key' => $row['idempotency_key'],
                    'confirmed_at' => $row['confirmed_at'],
                    'cancelled_at' => $row['cancelled_at'],
                    'cancelled_by' => $row['cancelled_by'],
                    'cancellation_reason' => $row['cancellation_reason'],
                    'restaurant_name_snapshot' => $rest->name,
                ]
            );
        }
    }

    private function seedAccountIfAbsent(
        string $email,
        string $name,
        UserRole $role,
        ?int $restaurantId
    ): User {
        $normalizedEmail = strtolower(trim($email));
        $existing = User::query()->where('email', $normalizedEmail)->first();
        if ($existing !== null) {
            return $existing;
        }

        $user = new User();
        $user->name = $name;
        $user->email = $normalizedEmail;
        $user->password = Hash::make('password123');
        $user->email_verified_at = now();
        $user->role = $role;
        $user->restaurant_id = $role === UserRole::Staff ? $restaurantId : null;
        $user->save();

        return $user;
    }
}
