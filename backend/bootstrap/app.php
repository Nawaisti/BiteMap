<?php

use App\Http\Middleware\AuthenticateApiDual;
use App\Http\Middleware\AuthenticateJwt;
use App\Http\Middleware\EnsureUserHasRole;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse;
use Illuminate\Cookie\Middleware\EncryptCookies;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Foundation\Http\Middleware\ValidateCsrfToken;
use Illuminate\Http\Request;
use Illuminate\Routing\Middleware\SubstituteBindings;
use Illuminate\Routing\Middleware\ThrottleRequests;
use Illuminate\Session\Middleware\StartSession;
use Illuminate\Session\TokenMismatchException;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Selective stateful cookie + CSRF group ONLY for /api/auth/* and /api/restaurants mutations
        // Leaves public GET catalog reads and stateless guest /api/reservations* unaffected.
        $middleware->group('api.stateful', [
            EncryptCookies::class,
            AddQueuedCookiesToResponse::class,
            StartSession::class,
            ValidateCsrfToken::class,
            SubstituteBindings::class,
        ]);

        $middleware->alias([
            'auth.api' => AuthenticateApiDual::class,
            'auth.jwt' => AuthenticateJwt::class,
            'role' => EnsureUserHasRole::class,
        ]);

        $middleware->prependToPriorityList(
            ThrottleRequests::class,
            AuthenticateJwt::class,
        );

        $middleware->prependToPriorityList(
            ThrottleRequests::class,
            AuthenticateApiDual::class,
        );

        $middleware->redirectGuestsTo(static function (Request $request): ?string {
            if ($request->is('api/*') || $request->expectsJson()) {
                return null;
            }

            return route('login');
        });
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->render(function (AuthenticationException $e, Request $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'status' => 'error',
                    'source' => 'BiteMap Laravel REST API v1',
                    'code' => 'UNAUTHENTICATED',
                    'message' => 'Authentication required.',
                    'timestamp' => gmdate('c'),
                ], 401);
            }

            return null;
        });

        $exceptions->render(function (AccessDeniedHttpException|AuthorizationException $e, Request $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'status' => 'error',
                    'source' => 'BiteMap Laravel REST API v1',
                    'code' => 'FORBIDDEN',
                    'message' => $e->getMessage() ?: 'You are not authorized to perform this action.',
                    'timestamp' => gmdate('c'),
                ], 403);
            }

            return null;
        });

        $exceptions->render(function (TokenMismatchException $e, Request $request) {
            if ($request->is('api/*') || $request->expectsJson()) {
                return response()->json([
                    'status' => 'error',
                    'source' => 'BiteMap Laravel REST API v1',
                    'code' => 'CSRF_TOKEN_MISMATCH',
                    'message' => 'CSRF token mismatch.',
                    'timestamp' => gmdate('c'),
                ], 419);
            }

            return null;
        });

        $exceptions->render(function (HttpExceptionInterface $e, Request $request) {
            if ($e->getStatusCode() === 419 && ($request->is('api/*') || $request->expectsJson())) {
                return response()->json([
                    'status' => 'error',
                    'source' => 'BiteMap Laravel REST API v1',
                    'code' => 'CSRF_TOKEN_MISMATCH',
                    'message' => 'CSRF token mismatch.',
                    'timestamp' => gmdate('c'),
                ], 419);
            }

            return null;
        });
    })->create();
