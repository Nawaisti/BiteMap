<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AuthenticateApiDual
{
    public function __construct(
        private readonly AuthenticateJwt $authenticateJwt
    ) {
    }

    /**
     * Authenticates API mutations strictly via stateless JWT Bearer when an Authorization
     * header is present, or via the authenticated web session guard when absent.
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->hasHeader('Authorization')) {
            return $this->authenticateJwt->handle($request, $next);
        }

        if (! Auth::guard('web')->check()) {
            throw new AuthenticationException('Authentication required.', ['web']);
        }

        $previousGuard = Auth::getDefaultDriver();
        Auth::shouldUse('web');

        try {
            return $next($request);
        } finally {
            Auth::shouldUse($previousGuard);
        }
    }
}
