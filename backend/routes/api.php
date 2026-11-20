<?php

use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\RestaurantController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::apiResource('restaurants', RestaurantController::class)
    ->names('api.restaurants')
    ->missing(
        static fn (Request $request) => RestaurantController::notFoundResponse(
            (string) $request->route('restaurant', '')
        )
    );

// M3.3C5 Stateless guest-first reservation endpoints (access-token & idempotency protected)
Route::post('reservations', [ReservationController::class, 'store'])
    ->middleware('throttle:reservations-create')
    ->name('api.reservations.store');

Route::post('reservations/lookup', [ReservationController::class, 'lookup'])
    ->middleware('throttle:reservations-lookup')
    ->name('api.reservations.lookup');

Route::get('reservations/{bookingCode}', [ReservationController::class, 'show'])
    ->middleware('throttle:reservations-show')
    ->name('api.reservations.show');

Route::post('reservations/{bookingCode}/cancel', [ReservationController::class, 'cancel'])
    ->middleware('throttle:reservations-cancel')
    ->name('api.reservations.cancel');
