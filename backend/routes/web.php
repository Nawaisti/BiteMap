<?php

use App\Http\Controllers\RestaurantController;
use App\Http\Controllers\WebAuthController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('login', [WebAuthController::class, 'showLogin'])
    ->name('login');

Route::post('login', [WebAuthController::class, 'login'])
    ->middleware('throttle:auth-login')
    ->name('login.attempt');

Route::post('logout', [WebAuthController::class, 'logout'])
    ->middleware('auth:web')
    ->name('logout');

Route::middleware('auth:web')->group(function (): void {
    Route::resource('restaurants', RestaurantController::class);
});
