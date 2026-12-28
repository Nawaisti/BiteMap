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

Route::get('assets/{path}', function (string $path) {
    if (str_contains($path, '..') || str_contains($path, "\0")) {
        abort(404);
    }

    $assetsRoot = realpath(base_path('../assets'));
    $targetFile = $assetsRoot !== false
        ? realpath($assetsRoot . DIRECTORY_SEPARATOR . str_replace('/', DIRECTORY_SEPARATOR, $path))
        : false;

    if (
        $assetsRoot === false
        || $targetFile === false
        || ! str_starts_with($targetFile, $assetsRoot . DIRECTORY_SEPARATOR)
        || ! is_file($targetFile)
    ) {
        abort(404);
    }

    return response()->file($targetFile);
})->where('path', '.*')->name('bitemap.assets');
