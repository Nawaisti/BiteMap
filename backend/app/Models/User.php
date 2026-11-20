<?php

namespace App\Models;

use App\Enums\UserRole;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable(['name', 'email', 'password'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'role' => UserRole::class,
            'restaurant_id' => 'integer',
        ];
    }

    public function restaurant(): BelongsTo
    {
        return $this->belongsTo(Restaurant::class, 'restaurant_id');
    }

    public function resolvedRole(): UserRole
    {
        return $this->role instanceof UserRole ? $this->role : UserRole::Customer;
    }

    public function hasRole(UserRole ...$roles): bool
    {
        return in_array($this->resolvedRole(), $roles, true);
    }

    public function isCustomer(): bool
    {
        return $this->resolvedRole() === UserRole::Customer;
    }

    public function isStaff(): bool
    {
        return $this->resolvedRole() === UserRole::Staff;
    }

    public function isAdmin(): bool
    {
        return $this->resolvedRole() === UserRole::Admin;
    }

    public function canManageRestaurant(Restaurant|int $restaurant): bool
    {
        if ($this->isAdmin()) {
            return true;
        }

        if (! $this->isStaff() || $this->restaurant_id === null) {
            return false;
        }

        $targetId = $restaurant instanceof Restaurant ? (int) $restaurant->id : (int) $restaurant;

        return $targetId > 0 && (int) $this->restaurant_id === $targetId;
    }

    /**
     * Serialize only safe public identity fields; never expose password hashes or tokens.
     *
     * @return array<string, mixed>
     */
    public function toAuthArray(): array
    {
        $role = $this->resolvedRole();
        $restaurant = $this->restaurant_id !== null
            ? ($this->relationLoaded('restaurant') ? $this->restaurant : $this->restaurant()->first())
            : null;

        return [
            'id' => (int) $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'role' => $role->value,
            'role_label' => $role->label(),
            'restaurant_id' => $this->restaurant_id !== null ? (int) $this->restaurant_id : null,
            'restaurant_slug' => $restaurant?->slug,
            'restaurant_name' => $restaurant?->name,
        ];
    }
}
