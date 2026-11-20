<?php

namespace App\Console\Commands;

use App\Enums\UserRole;
use App\Models\Restaurant;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateUserCommand extends Command
{
    protected $signature = 'bitemap:create-user
                            {--name= : Display name}
                            {--email= : Unique email address}
                            {--role=customer : Role (customer, staff, admin)}
                            {--restaurant= : Restaurant slug or DB ID (required for staff)}';

    protected $description = 'Explicitly provision a BiteMap user account (customer, staff, or admin) with interactive password prompt.';

    public function handle(): int
    {
        $name = trim((string) ($this->option('name') ?: $this->ask('Name')));
        $email = strtolower(trim((string) ($this->option('email') ?: $this->ask('Email address'))));
        $roleInput = strtolower(trim((string) ($this->option('role') ?: 'customer')));
        $role = UserRole::tryFrom($roleInput);

        if ($name === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('Valid name and email address are required.');

            return self::FAILURE;
        }

        if ($role === null) {
            $this->error('Invalid role. Allowed values: ' . implode(', ', UserRole::values()));

            return self::FAILURE;
        }

        if (User::query()->where('email', $email)->exists()) {
            $this->error("User [{$email}] already exists. Existing accounts and passwords are never overwritten.");

            return self::FAILURE;
        }

        $restaurantId = null;
        if ($role === UserRole::Staff) {
            $restInput = trim((string) ($this->option('restaurant') ?: $this->ask('Assigned restaurant slug or ID')));
            $restaurant = $restInput !== '' ? Restaurant::findByIdentifier($restInput) : null;
            if ($restaurant === null) {
                $this->error('Staff accounts require an existing restaurant slug or numeric ID.');

                return self::FAILURE;
            }
            $restaurantId = (int) $restaurant->id;
        }

        $password = (string) $this->secret('Password (minimum 8 characters)');
        $confirm = (string) $this->secret('Confirm password');
        if (strlen($password) < 8 || $password !== $confirm) {
            $this->error('Password must be at least 8 characters and match confirmation.');

            return self::FAILURE;
        }

        $user = new User();
        $user->name = $name;
        $user->email = $email;
        $user->password = Hash::make($password);
        $user->email_verified_at = now();
        $user->role = $role;
        $user->restaurant_id = $restaurantId;
        $user->save();

        $this->info("Provisioned {$role->value} user [{$user->email}] (ID #{$user->id}).");

        return self::SUCCESS;
    }
}
