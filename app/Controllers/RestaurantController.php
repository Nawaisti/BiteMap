<?php
/**
 * BiteMap — RestaurantController (app/Controllers/RestaurantController.php)
 * Week 7 (Vanilla PHP MVC — Controller Layer)
 *
 * Orchestrates the Restaurant Detail request:
 *   User -> Request (pages/restaurant.php?id=...) -> RestaurantController::show($id)
 *        -> Restaurant::findById($id) & Quest::forRestaurant($id) -> app/Views/restaurant/show.php
 */

declare(strict_types=1);

require_once dirname(__DIR__, 2) . '/includes/functions.php';

class RestaurantController
{
    /**
     * Displays a single restaurant detail page (or hydrating Detail shell for Laravel-only /
     * external Geoapify identifiers), or a 404 view when no identifier is supplied.
     */
    public function show(?string $id): void
    {
        $basePath = '../';
        $currentPage = 'restaurant';
        $requestedId = $id !== null ? trim($id) : null;

        if ($requestedId === null || $requestedId === '') {
            http_response_code(404);
            $pageTitle = 'Restaurant Not Found — BiteMap Culinary Quest';
            $pageDescription = 'The restaurant you are looking for does not exist or may have been removed.';
            require dirname(__DIR__) . '/Views/restaurant/not-found.php';
            return;
        }

        // Leaflet CSS & JS for interactive map rendering (SSR canonical and hydrated records)
        $extraHead = '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />';
        $extraScripts = '<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>';
        $daysOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

        // Query the Model layer for canonical dataset match
        $restaurant = Restaurant::findById($requestedId);

        if ($restaurant === null) {
            // Intentional HTTP 200 hydrating Detail shell so Laravel-only DB entries and geo- IDs resolve client-side
            $isHydratingShell = true;
            $pageTitle = 'Loading Restaurant — BiteMap Culinary Quest';
            $pageDescription = 'Loading verified restaurant menu, location, and opening hours on BiteMap.';
            $todayStatus = [
                'day' => getTodayDayName(),
                'is_open' => false,
                'is_24h' => false,
                'label' => '',
                'badge_variant' => 'badge-neutral',
            ];
            $restaurantQuests = [];

            require dirname(__DIR__) . '/Views/restaurant/show.php';
            return;
        }

        $isHydratingShell = false;
        $pageTitle = $restaurant->getName() . ' — BiteMap Culinary Quest';
        $pageDescription = $restaurant->getDescription()
            ?? ('View menu, location, opening hours, and Culinary Quest objectives for ' . $restaurant->getName() . ' on BiteMap.');

        // Evaluate operating hours status & associated quests via Model methods
        $todayStatus = $restaurant->getTodayStatus();
        $restaurantQuests = Quest::forRestaurant($restaurant->getId());

        // Render the Restaurant Detail View
        require dirname(__DIR__) . '/Views/restaurant/show.php';
    }
}
