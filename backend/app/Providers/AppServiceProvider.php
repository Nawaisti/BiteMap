<?php

namespace App\Providers;

use App\Http\Middleware\ValidateApiOrSessionCsrfToken;
use App\Models\Reservation;
use App\Models\Restaurant;
use App\Policies\ReservationPolicy;
use App\Policies\RestaurantPolicy;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Foundation\Http\Middleware\ValidateCsrfToken;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Throwable;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(ValidateCsrfToken::class, ValidateApiOrSessionCsrfToken::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::policy(Restaurant::class, RestaurantPolicy::class);
        Gate::policy(Reservation::class, ReservationPolicy::class);

        Auth::viaRequest('jwt', static function (Request $request) {
            return $request->attributes->get('jwt_user');
        });

        $rateLimitResponse = static fn () => response()->json([
            'status' => 'error',
            'source' => 'BiteMap Laravel REST API v1',
            'code' => 'TOO_MANY_REQUESTS',
            'message' => 'Too many reservation requests. Please wait before trying again.',
            'timestamp' => gmdate('c'),
        ], 429);

        $authRateLimitResponse = static fn () => response()->json([
            'status' => 'error',
            'source' => 'BiteMap Laravel REST API v1',
            'code' => 'TOO_MANY_REQUESTS',
            'message' => 'Too many authentication attempts. Please wait a minute before trying again.',
            'timestamp' => gmdate('c'),
        ], 429);

        RateLimiter::for('reservations-create', function (Request $request) use ($rateLimitResponse) {
            $restaurantBucket = self::resolveCanonicalRestaurantLimiterBucket($request);

            return [
                Limit::perMinute(10)
                    ->by($request->ip() . '|' . $restaurantBucket)
                    ->response($rateLimitResponse),
                Limit::perMinute(20)
                    ->by($request->ip())
                    ->response($rateLimitResponse),
            ];
        });

        RateLimiter::for('reservations-show', function (Request $request) use ($rateLimitResponse) {
            return Limit::perMinute(30)
                ->by($request->ip())
                ->response($rateLimitResponse);
        });

        RateLimiter::for('reservations-lookup', function (Request $request) use ($rateLimitResponse) {
            return Limit::perMinute(20)
                ->by($request->ip())
                ->response($rateLimitResponse);
        });

        RateLimiter::for('reservations-cancel', function (Request $request) use ($rateLimitResponse) {
            return Limit::perMinute(10)
                ->by($request->ip())
                ->response($rateLimitResponse);
        });

        RateLimiter::for('auth-login', function (Request $request) use ($authRateLimitResponse) {
            $rawEmail = $request->input('email');
            $normalizedEmail = is_string($rawEmail) ? strtolower(trim($rawEmail)) : '';
            $bucket = $request->ip() . '|' . ($normalizedEmail !== '' ? $normalizedEmail : 'anonymous');

            if ($request->is('api/*') || $request->expectsJson()) {
                return Limit::perMinute(10)
                    ->by($bucket)
                    ->response($authRateLimitResponse);
            }

            return Limit::perMinute(10)->by($bucket);
        });

        RateLimiter::for('auth-register', function (Request $request) use ($authRateLimitResponse) {
            return Limit::perMinute(5)
                ->by($request->ip())
                ->response($authRateLimitResponse);
        });

        RateLimiter::for('admin-reservations-read', function (Request $request) use ($rateLimitResponse) {
            $key = $request->user() !== null ? 'user:' . $request->user()->id : $request->ip();

            return Limit::perMinute(60)
                ->by($key)
                ->response($rateLimitResponse);
        });

        RateLimiter::for('admin-reservations-write', function (Request $request) use ($rateLimitResponse) {
            $key = $request->user() !== null ? 'user:' . $request->user()->id : $request->ip();

            return Limit::perMinute(30)
                ->by($key)
                ->response($rateLimitResponse);
        });
    }

    /**
     * Resolves a supplied restaurant identifier (slug or numeric database ID) to a canonical
     * per-restaurant rate-limiter bucket key ('restaurant:<id>'), or 'invalid' when missing/unknown.
     */
    private static function resolveCanonicalRestaurantLimiterBucket(Request $request): string
    {
        $raw = $request->input('restaurant_id', $request->input('restaurant'));
        if (! is_string($raw) && ! is_numeric($raw)) {
            return 'invalid';
        }

        $clean = trim((string) $raw);
        if (
            $clean === '' ||
            strlen($clean) > 120 ||
            ! preg_match('/^[A-Za-z0-9_-]+$/', $clean)
        ) {
            return 'invalid';
        }

        try {
            $baseQuery = Restaurant::query()->toBase();
            $resolvedId = ctype_digit($clean)
                ? ($baseQuery->where('slug', $clean)->value('id') ?? Restaurant::query()->toBase()->where('id', (int) $clean)->value('id'))
                : $baseQuery->where('slug', $clean)->value('id');
        } catch (Throwable) {
            $resolvedId = null;
        }

        return $resolvedId !== null ? 'restaurant:' . $resolvedId : 'invalid';
    }
}
