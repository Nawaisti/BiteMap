<?php

return [
    'frontend_home_url' => env('BITEMAP_FRONTEND_URL'),

    /*
    |--------------------------------------------------------------------------
    | Additive JWT Authentication Settings (Week 11 / Sprint 09)
    |--------------------------------------------------------------------------
    |
    | Signing secret MUST be configured via JWT_SECRET (>= 32 bytes for HS256).
    | No hardcoded production secret exists; missing/weak keys fail closed.
    |
    */
    'jwt' => [
        'secret' => env('JWT_SECRET'),
        'algo' => env('JWT_ALGO', 'HS256'),
        'ttl_seconds' => (int) env('JWT_TTL_SECONDS', 3600),
        'issuer' => env('JWT_ISSUER', env('APP_URL', 'http://localhost/backend')),
        'leeway_seconds' => (int) env('JWT_LEEWAY_SECONDS', 0),
    ],

    /*
    |--------------------------------------------------------------------------
    | Local / Testing Demo Account Passwords
    |--------------------------------------------------------------------------
    |
    | Values default to null and are ONLY read in local or testing environments
    | by UserSeeder. Privileged accounts are never auto-seeded in production.
    |
    */
    'demo_accounts' => [
        'admin_email' => env('BITEMAP_DEMO_ADMIN_EMAIL', 'admin@bitemap.local'),
        'admin_password' => env('BITEMAP_DEMO_ADMIN_PASSWORD'),
        'staff_email' => env('BITEMAP_DEMO_STAFF_EMAIL', 'staff.okiru@bitemap.local'),
        'staff_password' => env('BITEMAP_DEMO_STAFF_PASSWORD'),
        'staff_restaurant_slug' => env('BITEMAP_DEMO_STAFF_RESTAURANT', 'okiru-ramen'),
        'customer_email' => env('BITEMAP_DEMO_CUSTOMER_EMAIL', 'customer@bitemap.local'),
        'customer_password' => env('BITEMAP_DEMO_CUSTOMER_PASSWORD'),
    ],
];
