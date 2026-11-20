<?php

namespace App\Policies;

use App\Models\Restaurant;
use App\Models\User;

class RestaurantPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin() || $user->isStaff();
    }

    public function view(User $user, Restaurant $restaurant): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isStaff() && $user->canManageRestaurant($restaurant);
    }

    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    public function update(User $user, Restaurant $restaurant): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isStaff() && $user->canManageRestaurant($restaurant);
    }

    public function delete(User $user, Restaurant $restaurant): bool
    {
        return $user->isAdmin();
    }
}
