# BiteMap Backend — Laravel 13 Setup & API Guide

Laravel backend module for **BiteMap — Culinary Adventure**, mounted at `/backend/` alongside the legacy PHP MVC frontend under the same origin (`http://localhost/BiteMap/` + `/backend/` or `http://bitemap.test/` + `/backend/`).

## Prerequisites & Configuration
1. Copy `.env.example` to `.env` if setting up a fresh checkout and configure MariaDB (`DB_CONNECTION=mysql`, `DB_DATABASE=bitemap`, `SESSION_PATH=/backend`, `APP_URL=http://bitemap.test/backend` or `http://localhost/backend`).
2. Configure XAMPP Apache using [docs/xampp-apache-bitemap.conf.example](../docs/xampp-apache-bitemap.conf.example) so Apache mounts **only** `backend/public` at `/backend` (`RewriteBase /backend/` in `public/.htaccess`).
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
  - Blade `/backend/restaurants` uses Laravel `web` session + CSRF middleware and `RestaurantPolicy`.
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
