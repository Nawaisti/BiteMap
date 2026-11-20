<?php

namespace App\Policies;

use App\Models\Reservation;
use App\Models\User;

class ReservationPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin() || $user->isStaff();
    }

    public function view(User $user, Reservation $reservation): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isStaff() && $user->canManageRestaurant((int) $reservation->restaurant_id);
    }

    public function updateStatus(User $user, Reservation $reservation): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isStaff() && $user->canManageRestaurant((int) $reservation->restaurant_id);
    }
}
