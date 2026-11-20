<?php

namespace App\Http\Controllers\Api;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    private const API_SOURCE = 'BiteMap Laravel REST API v1';

    public function csrf(Request $request): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'csrf_token' => csrf_token(),
            'timestamp' => gmdate('c'),
        ], 200);
    }

    public function register(RegisterRequest $request): JsonResponse
    {
        $validated = $request->validated();

        $user = new User();
        $user->name = $validated['name'];
        $user->email = $validated['email'];
        $user->password = $validated['password'];
        // Public registration always assigns Customer with null restaurant_id (ignore any extra client fields)
        $user->role = UserRole::Customer;
        $user->restaurant_id = null;
        $user->save();

        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'message' => 'Account created successfully.',
            'timestamp' => gmdate('c'),
            'user' => $user->toAuthArray(),
            'csrf_token' => csrf_token(),
        ], 201);
    }

    public function login(LoginRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $remember = (bool) ($validated['remember'] ?? false);

        if (! Auth::guard('web')->attempt([
            'email' => $validated['email'],
            'password' => $validated['password'],
        ], $remember)) {
            return response()->json([
                'status' => 'error',
                'source' => self::API_SOURCE,
                'code' => 'INVALID_CREDENTIALS',
                'message' => 'Invalid email or password.',
                'timestamp' => gmdate('c'),
            ], 401);
        }

        $request->session()->regenerate();

        /** @var User $user */
        $user = $request->user();

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'message' => 'Signed in successfully.',
            'timestamp' => gmdate('c'),
            'user' => $user->toAuthArray(),
            'csrf_token' => csrf_token(),
        ], 200);
    }

    public function me(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'timestamp' => gmdate('c'),
            'user' => $user->toAuthArray(),
            'csrf_token' => csrf_token(),
        ], 200);
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            'status' => 'success',
            'source' => self::API_SOURCE,
            'message' => 'Logged out successfully.',
            'timestamp' => gmdate('c'),
            'csrf_token' => csrf_token(),
        ], 200);
    }
}
