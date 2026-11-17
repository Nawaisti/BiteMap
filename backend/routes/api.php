<?php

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
