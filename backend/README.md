# BiteMap Backend — Laravel 13 Setup & API Guide

Laravel backend module for **BiteMap — Culinary Adventure**, mounted at `/backend/` alongside the legacy PHP MVC frontend under the same origin (`http://localhost/BiteMap/` + `/backend/` or `http://bitemap.test/` + `/backend/`).

## Prerequisites & Configuration
1. Copy `.env.example` to `.env` if setting up a fresh checkout and configure MariaDB (`DB_CONNECTION=mysql`, `DB_DATABASE=bitemap`, `SESSION_PATH=/backend`, `APP_URL=http://bitemap.test/backend` or `http://localhost/backend`).
2. Configure `JWT_SECRET` in `.env` with at least 32 random characters (e.g., `openssl rand -base64 48`) for Week 11 stateless JWT endpoints (`JWT_ALGO=HS256`, `JWT_TTL_SECONDS=3600`, `JWT_ISSUER="${APP_URL}"`). Never hardcode secrets; missing/short `JWT_SECRET` fails closed with `HTTP 503`.
3. Configure XAMPP Apache using [docs/xampp-apache-bitemap.conf.example](../docs/xampp-apache-bitemap.conf.example) so Apache mounts **only** `backend/public` at `/backend` (`RewriteBase /backend/` in `public/.htaccess`).
   - If using `http://localhost/BiteMap/` + `/backend/`, optionally set `BITEMAP_FRONTEND_URL=/BiteMap/index.php` in `.env` so the Blade header's **Legacy BiteMap Home** link returns to `/BiteMap/index.php`.

## Database Initialization & Seeding
```bash
cd /mnt/d/Development/BiteMap/backend
php artisan key:generate
php artisan migrate --seed
```
- **Idempotent Restaurant Seed (`RestaurantSeeder`):** Imports the canonical Malang spots from `../data/restaurants.php`.
- **Safe User Seed (`UserSeeder`):** Only runs in `local`/`testing` environments when `BITEMAP_DEMO_ADMIN_PASSWORD`, `BITEMAP_DEMO_STAFF_PASSWORD`, and/or `BITEMAP_DEMO_CUSTOMER_PASSWORD` are supplied. Existing users and passwords are never overwritten, and `APP_ENV=production` is strictly blocked.
- **Explicit User CLI:**
  ```bash
  php artisan bitemap:create-user --name="Platform Admin" --email="admin@bitemap.local" --role=admin
  ```

## Key Endpoints & Middleware
- **Middleware (`bootstrap/app.php`):**
  - Public `GET /api/restaurants*` and stateless guest `POST/GET /api/reservations*` do not require cookies/CSRF.
  - `api.stateful` (session cookies + CSRF + binding) protects `/api/auth/*`, `POST/PUT/PATCH/DELETE /api/restaurants*`, and `/api/admin/reservations*`.
  - `auth.jwt` (`AuthenticateJwt` + `firebase/php-jwt` `HS256`) protects `/api/jwt/me` and `/api/jwt/admin/reservations*` using `Authorization: Bearer <token>`, resolving live user & roles from MariaDB without altering or replacing session auth.
  - Blade `/backend/restaurants` uses Laravel `web` session + CSRF middleware and `RestaurantPolicy`.
- **Stateless JWT Demo (Postman / Insomnia):**
  1. `POST /backend/api/jwt/login` with `{"email": "...", "password": "..."}` -> `200 OK` returning `access_token` + `token_type: "bearer"`.
  2. `GET /backend/api/jwt/me` (any role) or `GET /backend/api/jwt/admin/reservations` (`admin`/`staff` only) with header `Authorization: Bearer <token>` -> `200 OK`.
  3. Missing or invalid/expired tokens -> `401`.
- **Roles (`App\Enums\UserRole`):** `customer`, `staff` (scoped to assigned `restaurant_id`), `admin` (cross-restaurant access).

## Running Laravel Tests
Uses in-memory SQLite (`phpunit.xml`), keeping the local MariaDB development database untouched:
```bash
wsl -d Ubuntu -e bash -lc "cd /mnt/d/Development/BiteMap/backend && php artisan test"
```

---

*Upstream Laravel framework references follow below.*

<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
