<?php

use App\Http\Controllers\Api\AdminReservationController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\JwtAuthController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\RestaurantController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Cookie + CSRF-protected authentication endpoints
Route::prefix('auth')->middleware('api.stateful')->group(function (): void {
    Route::get('csrf', [AuthController::class, 'csrf'])
        ->name('api.auth.csrf');

    Route::post('register', [AuthController::class, 'register'])
        ->middleware('throttle:auth-register')
        ->name('api.auth.register');

    Route::post('login', [AuthController::class, 'login'])
        ->middleware('throttle:auth-login')
        ->name('api.auth.login');

    Route::middleware('auth:web')->group(function (): void {
        Route::post('logout', [AuthController::class, 'logout'])
            ->name('api.auth.logout');
        Route::get('me', [AuthController::class, 'me'])
            ->name('api.auth.me');
    });
});

// Public stateless restaurant discovery & catalog reads
Route::get('restaurants', [RestaurantController::class, 'index'])
    ->name('api.restaurants.index');

Route::get('restaurants/{restaurant}', [RestaurantController::class, 'show'])
    ->name('api.restaurants.show')
    ->missing(
        static fn (Request $request) => RestaurantController::notFoundResponse(
            (string) $request->route('restaurant', '')
        )
    );

// Protected restaurant administrative mutations (session+CSRF OR stateless JWT Bearer + policy)
Route::middleware(['api.stateful', 'auth.api'])->group(function (): void {
    Route::post('restaurants', [RestaurantController::class, 'store'])
        ->name('api.restaurants.store');

    Route::match(['put', 'patch'], 'restaurants/{restaurant}', [RestaurantController::class, 'update'])
        ->name('api.restaurants.update')
        ->missing(
            static fn (Request $request) => RestaurantController::notFoundResponse(
                (string) $request->route('restaurant', '')
            )
        );

    Route::delete('restaurants/{restaurant}', [RestaurantController::class, 'destroy'])
        ->name('api.restaurants.destroy')
        ->missing(
            static fn (Request $request) => RestaurantController::notFoundResponse(
                (string) $request->route('restaurant', '')
            )
        );
});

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

// M4.2 Authenticated Staff/Admin operational reservation management endpoints
Route::prefix('admin')->middleware(['api.stateful', 'auth:web', 'role:admin,staff'])->group(function (): void {
    Route::get('reservations', [AdminReservationController::class, 'index'])
        ->middleware('throttle:admin-reservations-read')
        ->name('api.admin.reservations.index');

    Route::get('reservations/{bookingCode}', [AdminReservationController::class, 'show'])
        ->middleware('throttle:admin-reservations-read')
        ->name('api.admin.reservations.show');

    Route::patch('reservations/{bookingCode}/status', [AdminReservationController::class, 'updateStatus'])
        ->middleware('throttle:admin-reservations-write')
        ->name('api.admin.reservations.status');
});

// Week 11 / Sprint 09 Additive Stateless JWT REST API Endpoints
Route::prefix('jwt')->group(function (): void {
    Route::post('login', [JwtAuthController::class, 'login'])
        ->middleware('throttle:auth-login')
        ->name('api.jwt.login');

    Route::middleware('auth.jwt')->group(function (): void {
        Route::get('me', [JwtAuthController::class, 'me'])
            ->name('api.jwt.me');

        Route::middleware(['role:admin,staff', 'throttle:admin-reservations-read'])->group(function (): void {
            Route::get('admin/reservations', [AdminReservationController::class, 'index'])
                ->name('api.jwt.admin.reservations.index');

            Route::get('admin/reservations/{bookingCode}', [AdminReservationController::class, 'show'])
                ->name('api.jwt.admin.reservations.show');
        });
    });
});
