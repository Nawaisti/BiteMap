<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Seed optional local/testing demo accounts idempotently without ever
     * provisioning default accounts in production or overwriting existing passwords.
     */
    public function run(): void
    {
        if (app()->isProduction() || ! app()->environment(['local', 'testing'])) {
            return;
        }

        $demo = config('bitemap.demo_accounts', []);

        $this->provisionIfConfigured(
            email: $demo['admin_email'] ?? 'admin@bitemap.local',
            password: $demo['admin_password'] ?? null,
            name: 'BiteMap Platform Admin',
            role: UserRole::Admin,
            restaurantId: null
        );

        $staffRestaurantSlug = is_string($demo['staff_restaurant_slug'] ?? null)
            ? trim($demo['staff_restaurant_slug'])
            : 'okiru-ramen';
        $staffRestaurant = $staffRestaurantSlug !== ''
            ? Restaurant::findByIdentifier($staffRestaurantSlug)
            : null;

        if ($staffRestaurant !== null) {
            $this->provisionIfConfigured(
                email: $demo['staff_email'] ?? 'staff.okiru@bitemap.local',
                password: $demo['staff_password'] ?? null,
                name: $staffRestaurant->name . ' Staff',
                role: UserRole::Staff,
                restaurantId: (int) $staffRestaurant->id
            );
        }

        $this->provisionIfConfigured(
            email: $demo['customer_email'] ?? 'customer@bitemap.local',
            password: $demo['customer_password'] ?? null,
            name: 'BiteMap Demo Customer',
            role: UserRole::Customer,
            restaurantId: null
        );
    }

    private function provisionIfConfigured(
        mixed $email,
        mixed $password,
        string $name,
        UserRole $role,
        ?int $restaurantId
    ): void {
        if (! is_string($email) || trim($email) === '') {
            return;
        }

        if (! is_string($password) || trim($password) === '') {
            $this->command?->warn("Skipped demo user [{$email}]: password env variable is not configured.");

            return;
        }

        $normalizedEmail = strtolower(trim($email));
        if (User::query()->where('email', $normalizedEmail)->exists()) {
            return;
        }

        $user = new User();
        $user->name = $name;
        $user->email = $normalizedEmail;
        $user->password = Hash::make($password);
        $user->email_verified_at = now();
        $user->role = $role;
        $user->restaurant_id = $role === UserRole::Staff ? $restaurantId : null;
        $user->save();
    }
}
