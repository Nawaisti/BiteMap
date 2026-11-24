<?php

namespace App\Http\Controllers\Api;

use App\Exceptions\JwtAuthenticationException;
use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Models\User;
use App\Services\JwtTokenService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class JwtAuthController extends Controller
{
    private const API_SOURCE = 'BiteMap Laravel REST API v1';

    public function __construct(
        private readonly JwtTokenService $jwtTokens
    ) {
    }

    /**
     * POST /api/jwt/login
     * Authenticates a user against MariaDB and issues a stateless HS256 JWT without creating session cookies.
     */
    public function login(LoginRequest $request): JsonResponse
    {
        $validated = $request->validated();

        /** @var User|null $user */
        $user = User::query()
            ->where('email', $validated['email'])
            ->first();

        if ($user === null || ! Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'status' => 'error',
                'source' => self::API_SOURCE,
                'code' => 'INVALID_CREDENTIALS',
                'message' => 'Invalid email or password.',
                'timestamp' => gmdate('c'),
            ], 401);
        }

        try {
            $issued = $this->jwtTokens->issueForUser($user);
        } catch (JwtAuthenticationException $e) {
            return response()->json([
                'status' => 'error',
                'source' => self::API_SOURCE,
                'code' => $e->getErrorCode(),
                'message' => $e->getMessage(),
                'timestamp' => gmdate('c'),
            ], $e->getHttpStatus());
        }

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'message' => 'Signed in with JWT successfully.',
            'access_token' => $issued['access_token'],
            'token_type' => $issued['token_type'],
            'expires_in' => $issued['expires_in'],
            'timestamp' => gmdate('c'),
            'user' => $user->toAuthArray(),
        ], 200);
    }

    /**
     * GET /api/jwt/me
     * Protected JWT endpoint resolving the live authenticated User record from the database.
     */
    public function me(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $claims = $request->attributes->get('jwt_claims', []);

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'message' => 'Authenticated JWT session verified.',
            'timestamp' => gmdate('c'),
            'user' => $user->toAuthArray(),
            'token_claims' => is_array($claims) ? [
                'iss' => $claims['iss'] ?? null,
                'sub' => $claims['sub'] ?? null,
                'iat' => $claims['iat'] ?? null,
                'exp' => $claims['exp'] ?? null,
                'jti' => $claims['jti'] ?? null,
            ] : null,
        ], 200);
    }
}
