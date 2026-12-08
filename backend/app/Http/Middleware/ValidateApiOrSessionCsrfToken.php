<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Foundation\Http\Middleware\ValidateCsrfToken;

class ValidateApiOrSessionCsrfToken extends ValidateCsrfToken
{
    /**
     * Skips session CSRF enforcement only when an API restaurant request carries an explicit
     * Authorization: Bearer token, preventing cookie-based CSRF bypass while keeping stateless JWT working.
     */
    public function handle($request, Closure $next)
    {
        if ($request->is('api/restaurants*') && $this->hasBearerTokenHeader($request)) {
            return $next($request);
        }

        return parent::handle($request, $next);
    }

    private function hasBearerTokenHeader($request): bool
    {
        $token = $request->bearerToken();

        return is_string($token) && trim($token) !== '';
    }
}
