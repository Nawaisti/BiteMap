<?php

namespace App\Http\Middleware;

use App\Exceptions\JwtAuthenticationException;
use App\Models\User;
use App\Services\JwtTokenService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AuthenticateJwt
{
    private const API_SOURCE = 'BiteMap Laravel REST API v1';

    public function __construct(
        private readonly JwtTokenService $jwtTokens
    ) {
    }

    /**
     * Authenticates stateless REST API requests exclusively via Authorization: Bearer <token>.
     * Never trusts authorization roles from token claims or falls back to web session cookies.
     */
    public function handle(Request $request, Closure $next): Response
    {
        try {
            $token = $this->extractStrictBearerToken($request);
            $verified = $this->jwtTokens->decodeAndValidate($token);

            $user = User::query()->find($verified['user_id']);
            if ($user === null) {
                throw JwtAuthenticationException::invalidToken();
            }
        } catch (JwtAuthenticationException $e) {
            return response()->json([
                'status' => 'error',
                'source' => self::API_SOURCE,
                'code' => $e->getErrorCode(),
                'message' => $e->getMessage(),
                'timestamp' => gmdate('c'),
            ], $e->getHttpStatus());
        }

        $request->attributes->set('jwt_user', $user);
        $request->attributes->set('jwt_claims', $verified['claims']);
        $request->setUserResolver(static fn (?string $guard = null): User => $user);

        // Bind stateless 'jwt' guard for Gate / $this->authorize() without touching the 'web' session guard.
        $previousGuard = Auth::getDefaultDriver();
        Auth::shouldUse('jwt');
        Auth::guard('jwt')->setUser($user);

        try {
            return $next($request);
        } finally {
            Auth::guard('jwt')->forgetUser();
            Auth::shouldUse($previousGuard);
        }
    }

    private function extractStrictBearerToken(Request $request): string
    {
        $rawHeader = trim((string) $request->header('Authorization', ''));
        if ($rawHeader === '') {
            throw JwtAuthenticationException::missingToken();
        }

        $bearer = $request->bearerToken();
        if (! is_string($bearer) || trim($bearer) === '') {
            throw JwtAuthenticationException::invalidToken();
        }

        return trim($bearer);
    }
}
