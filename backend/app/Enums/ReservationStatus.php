<?php

namespace App\Enums;

enum ReservationStatus: string
{
    case Pending = 'pending';
    case Confirmed = 'confirmed';
    case Cancelled = 'cancelled';
    case Rejected = 'rejected';
    case Completed = 'completed';
    case NoShow = 'no_show';

    /**
     * Returns whether this status is a terminal state.
     */
    public function isTerminal(): bool
    {
        return in_array($this, [
            self::Cancelled,
            self::Rejected,
            self::Completed,
            self::NoShow,
        ], true);
    }

    /**
     * Returns whether a guest is permitted to cancel a reservation in this status.
     * In M3.3C5 Step 02, only pending reservations may be cancelled by guests.
     */
    public function canGuestCancel(): bool
    {
        return $this === self::Pending;
    }

    /**
     * Returns the list of valid target statuses from the current status.
     *
     * @return list<self>
     */
    public function allowedTransitions(bool $byGuest = false): array
    {
        if ($byGuest) {
            return match ($this) {
                self::Pending => [self::Cancelled],
                default => [],
            };
        }

        return match ($this) {
            self::Pending => [self::Confirmed, self::Rejected, self::Cancelled],
            self::Confirmed => [self::Cancelled, self::Completed, self::NoShow],
            self::Cancelled, self::Rejected, self::Completed, self::NoShow => [],
        };
    }

    /**
     * Checks whether transitioning to the target status is permitted.
     */
    public function canTransitionTo(self $target, bool $byGuest = false): bool
    {
        return in_array($target, $this->allowedTransitions($byGuest), true);
    }
}
