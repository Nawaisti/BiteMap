<?php

$appUrl = rtrim((string) env('APP_URL', ''), '/');
$appOrigin = '';
if ($appUrl !== '') {
    $parts = parse_url($appUrl);
    if (is_array($parts) && ! empty($parts['scheme']) && ! empty($parts['host'])) {
        $appOrigin = $parts['scheme'] . '://' . $parts['host'] . (! empty($parts['port']) ? ':' . $parts['port'] : '');
    }
}

$defaultOrigins = array_values(array_unique(array_filter([
    $appOrigin,
    'http://localhost',
    'http://localhost:3000',
    'http://localhost:5173',
])));

$rawOrigins = env('CORS_ALLOWED_ORIGINS');
$allowedOrigins = is_string($rawOrigins) && trim($rawOrigins) !== ''
    ? array_values(array_filter(array_map('trim', explode(',', $rawOrigins))))
    : $defaultOrigins;

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Mengatur akses lintas origin secara eksplisit untuk endpoint REST API
    | dan autentikasi BiteMap termasuk header Authorization untuk JWT Bearer.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => $allowedOrigins,

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => ['Authorization'],

    'max_age' => 0,

    'supports_credentials' => true,

];
