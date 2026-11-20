<?php

namespace App\Http\Middleware;

use App\Enums\UserRole;
use Closure;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;

class EnsureUserHasRole
{
    /**
     * Restrict access to users matching one of the allowed UserRole values.
     *
     * @throws AuthenticationException
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();
        if ($user === null) {
            throw new AuthenticationException('Authentication required.');
        }

        $allowedRoles = array_values(array_filter(array_map(
            static fn (string $role): ?UserRole => UserRole::tryFrom(strtolower(trim($role))),
            $roles
        )));

        if (empty($allowedRoles) || ! $user->hasRole(...$allowedRoles)) {
            throw new AccessDeniedHttpException('You are not authorized to access this resource.');
        }

        return $next($request);
    }
}
