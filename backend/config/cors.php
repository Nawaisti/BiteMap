<?php

$defaultOrigins = [
    'http://bitemap.test',
    'http://localhost',
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:5500',
];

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
