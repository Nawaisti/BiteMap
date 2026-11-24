# BiteMap — Culinary Adventure

**Explore Malang, One Bite at a Time.**

**BiteMap — Culinary Adventure** is a map-first restaurant discovery, culinary trail gamification, and live table reservation web application for Malang, East Java (focused on the Klojen / Jl. Bandung / Jl. Besar Ijen corridor).

It combines a **Vanilla PHP MVC** discovery layer (Weeks 1–7), an editorial **Vanilla JavaScript + Tailwind CSS v4 + Leaflet** interactive frontend, and a **Laravel 13 + MariaDB** backend API & Blade administration console (Week 9–10 through Milestone M5.1).

---

## 1. Architecture & Milestone Coverage

| Track / Milestone | Implemented Capabilities | Primary Components |
| :--- | :--- | :--- |
| **Weeks 1–7 Foundation** | Semantic HTML5/CSS, Tailwind CSS v4 (`src/output.css`), Leaflet 1.9.4 + OSM map sync, deterministic Culinary Quest XP & Badge engine, procedural PHP helpers, pure OOP Models, Vanilla PHP MVC | [index.php](index.php), `app/`, `data/`, `includes/`, `pages/explore.php`, `pages/restaurant.php`, `api/restaurants.php` |
| **M2 (Week 9–10 Foundation)** | Laravel 13 backend, MariaDB `restaurants` migration, `RestaurantSeeder`, `Restaurant` Eloquent model, `RestaurantRequest` validation, REST API (`/backend/api/restaurants`), Blade CRUD (`/backend/restaurants`) | `backend/app/Models/Restaurant.php`, `backend/app/Http/Controllers/RestaurantController.php`, `backend/app/Http/Controllers/Api/RestaurantController.php` |
| **M3.3A–M3.3C3 Integration** | Centralized frontend Catalog Store (`js/main.js`), live API hydration with legacy PHP/JSON/static fallback, safe Favorites persistence | [js/main.js](js/main.js) |
| **M3.3C4–M3.3C5 Guest Reservations** | MariaDB `reservations` persistence, SHA-256 capability tokens (`X-Reservation-Token`), Guest Token Wallet (`localStorage['bitemap_reservation_wallet']`), idempotency keys, Asia/Jakarta operating-hour & lead-time validation, batch lookup & guest cancel | [pages/reservation.html](pages/reservation.html), [pages/reservation-ticket.html](pages/reservation-ticket.html), `backend/app/Http/Controllers/Api/ReservationController.php` |
| **M4.1 Auth & Authorization** | Cookie session + selective CSRF middleware (`api.stateful`), `UserRole` enum (`customer`, `staff`, `admin`), `RestaurantPolicy`, Staff restaurant scoping, customer registration/login/logout | [pages/login.html](pages/login.html), [pages/register.html](pages/register.html), [pages/dashboard.html](pages/dashboard.html), `backend/app/Http/Controllers/Api/AuthController.php` |
| **M4.2 Staff/Admin Operations** | `ReservationPolicy`, server-scoped reservation listing/inspection, transaction-locked status transitions (`confirmed`, `rejected`, `completed`, `no_show`, `cancelled`), live dashboard UI, guest live status sync | [pages/admin.html](pages/admin.html), `backend/app/Http/Controllers/Api/AdminReservationController.php`, `backend/app/Enums/ReservationStatus.php` |
| **M5.1 Hardening & Demo Readiness** | `L-01` non-blocking wallet mismatch vs temporary outage notices, `L-02` Asia/Jakarta past-date reservation section (`Past Reservations · Awaiting Staff Update`), `L-03` reproducible XAMPP Apache template & docs, cross-page QA | [docs/xampp-apache-bitemap.conf.example](docs/xampp-apache-bitemap.conf.example), [README.md](README.md), [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) |
| **Week 11 / Sprint 09 (`W11-JWT`)** | Additive stateless JWT REST API authentication (`firebase/php-jwt`, `HS256`): `POST /api/jwt/login`, `auth.jwt` Bearer middleware resolving live DB user, protected `GET /api/jwt/me` and scoped `GET /api/jwt/admin/reservations*` while preserving session + CSRF auth | `backend/app/Services/JwtTokenService.php`, `backend/app/Http/Middleware/AuthenticateJwt.php`, `backend/app/Http/Controllers/Api/JwtAuthController.php` |

> **Scope & Deployment Honesty:** Verification has been executed on a local **XAMPP Apache + MariaDB** environment (not deployed to a remote cloud production server). Optional post-core items (`M4.3` linking `reservations.user_id`/favorites per customer account and `M5.2` normalizing JSON menu/quest arrays into database tables) remain unimplemented by design.

---

## 2. Core Features & Routes

### Frontend & Legacy PHP MVC Entry Points (`http://bitemap.test/...` or `http://localhost/BiteMap/...`)
1. **Homepage Atlas (`index.php`):** Interactive Klojen map (STOP 01–03 markers), Featured Spots, Selected Landmark Inspector (`Next Stop`), Culinary Quests & Explorer XP HUD.
2. **Map-First Explorer (`pages/explore.php` & `pages/explore.html`):** Live search, category/cuisine/rating/distance/`Open Now` filtering, sorting, and synced Leaflet markers.
3. **Restaurant Detail (`pages/restaurant.php?id=<slug>` & `pages/restaurant.html?id=<slug>`):** Factual Malang profiles (Okiru Ramen, Dialoogi Signature Restaurant Malang, Burger King Ijen Besar Malang, plus Laravel-created restaurants), Asia/Jakarta live open status, authentic menus, Quest check-in, Favorites toggle, and Reservation CTA.
4. **Guest Reservation Form (`pages/reservation.html?id=<slug>`):** Guest-first booking (no login required), client + Laravel validation (operating hours + minimum 30-minute WIB lead time), idempotent submission saving credentials to the browser Guest Token Wallet.
5. **Digital Reservation Ticket (`pages/reservation-ticket.html?code=...`):** Retrieves live status via `GET /backend/api/reservations/{bookingCode}` with `X-Reservation-Token`, supports manual credential recovery, `Refresh Status`, status/cancellation notes, and guest cancel while `pending`.
6. **Customer & Guest Dashboard (`pages/dashboard.html`):** Displays XP/Badges, Saved Favorites, live authenticated Profile Summary, Guest Token Wallet sync (`POST /backend/api/reservations/lookup`), non-blocking unmatched/offline wallet notices (`L-01`), and 3-way Asia/Jakarta schedule grouping (`Upcoming Reservation`, `Past Reservations · Awaiting Staff Update`, and `Reservation History`) (`L-02`).
7. **Authentication Pages (`pages/login.html`, `pages/register.html`):** Session cookie + CSRF (`X-CSRF-TOKEN`) login and customer registration with synchronous password-field clearing on submit.
8. **Staff/Admin Reservation Operations (`pages/admin.html`):** Role-gated operational console for `staff` (strictly scoped to assigned `restaurant_id`) and `admin` (all restaurants with restaurant filter) to confirm, decline, complete/check in, mark no-show, or cancel bookings.

### Laravel Backend Endpoints (`/backend/...`)
- **Blade Restaurant Management Console:** `http://localhost/backend/restaurants` (or `http://bitemap.test/backend/restaurants`) — session login + policy-enforced CRUD (`Admin`: full CRUD; `Staff`: view/edit assigned restaurant only; `Customer`: blocked `403`).
- **Public REST API:** `GET /backend/api/restaurants`, `GET /backend/api/restaurants/{id}`, `POST /backend/api/reservations`, `POST /backend/api/reservations/lookup`, `GET /backend/api/reservations/{bookingCode}`, `POST /backend/api/reservations/{bookingCode}/cancel`.
- **Stateful Auth & Operational APIs (`api.stateful` + CSRF + `auth:web`):** `/backend/api/auth/*` (`csrf`, `register`, `login`, `logout`, `me`), `POST/PUT/PATCH/DELETE /backend/api/restaurants*`, and `/backend/api/admin/reservations*`.
- **Stateless JWT REST APIs (Week 11 / Sprint 09, Additive):** `POST /backend/api/jwt/login` (issues `HS256` Bearer token without altering session auth), plus `auth.jwt`-protected `GET /backend/api/jwt/me` and role/ownership-scoped `GET /backend/api/jwt/admin/reservations*` (`role:admin,staff`).

---

## 3. Environment Prerequisites & XAMPP Apache Setup (`L-03`)

### Prerequisites
- **PHP:** 8.2+ (verified on PHP 8.4 via XAMPP and Ubuntu WSL)
- **MariaDB / MySQL:** MariaDB 10.4+ (XAMPP local service)
- **Composer:** 2.x (dependencies already installed in `backend/vendor/` for repo checkout)
- **Node.js & npm:** Node 20+ (`@tailwindcss/cli` v4.3.x dev dependency for CSS build and VM integration tests)
- **Python 3:** 3.10+ (for legacy MVC/API verification scripts)
- **XAMPP Apache:** With `mod_rewrite` enabled (`LoadModule rewrite_module modules/mod_rewrite.so`)

### Apache Mounting (`/BiteMap/` & `/backend/`)
Laravel's `backend/public/.htaccess` sets `RewriteBase /backend/`, and the frontend resolves backend endpoints relative to `/backend/api/...` so same-origin session cookies and CSRF tokens work seamlessly.

Do **not** let automated tools overwrite your host Apache config. Copy your preferred option from [docs/xampp-apache-bitemap.conf.example](docs/xampp-apache-bitemap.conf.example):
- **Option A (Recommended VirtualHost `http://bitemap.test/`):** Serves BiteMap at `http://bitemap.test/index.php` and mounts `backend/public` under `http://bitemap.test/backend/` with strict internal-directory deny rules (`backend/app`, `.env`, `.git`).
- **Option B (Subdirectory Aliases on `http://localhost/`):** Uses `Alias /BiteMap "D:/Development/BiteMap"` and `Alias /backend "D:/Development/BiteMap/backend/public"` (`http://localhost/BiteMap/index.php` + `http://localhost/backend/...`). Optional in `backend/.env`: set `BITEMAP_FRONTEND_URL=/BiteMap/index.php` and `SESSION_PATH=/backend`.

Verify Apache config syntax before restarting Apache:
```powershell
C:\xampp\apache\bin\httpd.exe -t
```
Then confirm live routing through Apache:
```powershell
curl.exe -i http://localhost/backend/api/restaurants
```

---

## 4. Database Setup, Migrations & Seeding Policy

1. Create an empty MariaDB database (for example `bitemap` for evaluation; **never run destructive reset commands on a database containing existing records you wish to keep**).
2. Configure `backend/.env` from `backend/.env.example` (`APP_KEY`, `APP_URL`, `DB_CONNECTION=mysql`, `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`, `SESSION_PATH=/backend`).
3. Generate `APP_KEY` if missing and run migrations + canonical restaurant seed (from `backend/`, or via WSL Ubuntu):
   ```bash
   cd /mnt/d/Development/BiteMap/backend
   php artisan key:generate
   php artisan migrate --seed
   ```
   *(For a brand-new empty classroom database, `php artisan migrate:fresh --seed` populates the schema cleanly.)*

### Seeder Behavior & Demo Credentials Policy
- **`RestaurantSeeder`:** Idempotently reads canonical profiles from [data/restaurants.php](data/restaurants.php) and seeds Okiru Ramen (`okiru-ramen`, Stop 1), Dialoogi Signature (`dialogi-signature-malang`, Stop 2), and Burger King Ijen Besar (`burger-king-ijen-besar-malang`, Stop 3) with verified factual Malang addresses. Re-running never creates duplicate rows.
- **`UserSeeder` Security Rules:**
  - **No hardcoded default passwords exist** in seeders or source files.
  - **Blocked in production (`APP_ENV=production`):** Never creates privileged accounts in production.
  - **Never overwrites existing users/passwords:** Re-running `db:seed` skips existing emails.
  - To provision local-only evaluation accounts during `db:seed` (in `local`/`testing` only), pass temporary env vars without committing secrets:
    ```bash
    BITEMAP_DEMO_ADMIN_PASSWORD="<choose-local-password>" \
    BITEMAP_DEMO_STAFF_PASSWORD="<choose-local-password>" \
    BITEMAP_DEMO_CUSTOMER_PASSWORD="<choose-local-password>" \
    php artisan db:seed
    ```
    Default emails when configured: `admin@bitemap.local` (Admin), `staff.okiru@bitemap.local` (Staff scoped to `okiru-ramen`), `customer@bitemap.local` (Customer).
  - Or provision individual accounts interactively anytime via Artisan:
    ```bash
    php artisan bitemap:create-user --name="Okiru Staff" --email="staff@okiru.local" --role=staff --restaurant=okiru-ramen
    ```
- **No QA reservations seeded:** Default database seeding leaves `reservations` clean (`0` sample rows).

---

## 5. Build & Automated Test Execution

### Frontend Tailwind CSS Build
```powershell
npm install
npm.cmd run build:css
```

### Laravel PHPUnit Suite (Recommended via WSL Ubuntu or XAMPP PHP with SQLite PDO)
```bash
wsl -d Ubuntu -e bash -lc "cd /mnt/d/Development/BiteMap/backend && php artisan test"
# Targeted Week 11 JWT suite:
wsl -d Ubuntu -e bash -lc "cd /mnt/d/Development/BiteMap/backend && php artisan test --filter JwtAuthenticationTest"
```

### Node VM & Live CDP Integration Suites (from project root)
```powershell
node scratch/test_m51_hardening.mjs
node scratch/test_admin_reservation_integration.mjs
node scratch/test_auth_integration.mjs
node scratch/test_reservation_integration.mjs
node scratch/test_home_integration.mjs
node scratch/test_explore_integration.mjs
node scratch/test_detail_integration.mjs
node scratch/test_catalog_store.mjs
node scratch/test_favorites_safety.mjs
node scratch/test_quest_engine.mjs
node scratch/test_acceptance_flows.mjs
node scratch/test_live_functional_flows.mjs
```

### Python Legacy MVC, REST API & Visual Audits
```powershell
python scratch/test_mvc.py
python scratch/test_api.py
python scratch/test_badge_favorite_audit.py
```

---

## 6. Academic Demonstration Walkthrough (Week 9 & Week 10)

1. **Public Discovery & Gamification:** Open `http://localhost/BiteMap/index.php` (or `http://bitemap.test/index.php`) -> click map pins (`STOP 01`–`03`), `Next Stop`, check in for `+25 XP`, and inspect `pages/explore.php` filters and `pages/restaurant.php?id=okiru-ramen` factual address & Asia/Jakarta live status.
2. **Guest Reservation & Token Wallet:** Open `pages/reservation.html?id=okiru-ramen` without logging in -> submit a valid future booking (note 30-min WIB minimum lead time) -> observe `HTTP 201` ticket on `pages/reservation-ticket.html`, booking code `BM-...`, and automatic saving into `localStorage['bitemap_reservation_wallet']`.
3. **Customer Authentication:** Register a customer account at `pages/register.html` (or log in at `pages/login.html`) -> verify `pages/dashboard.html` displays Customer identity, Guest Token Wallet bookings, Favorites/XP, and hides Staff/Admin operational links -> confirm direct visit to `pages/admin.html` is rejected (`Access Restricted`). Sign out and confirm session invalidation.
4. **Staff Scoped Reservation Lifecycle:** Sign in with your local Staff account assigned to Okiru Ramen -> open **Reservation Operations** (`pages/admin.html`) -> verify only Okiru bookings appear (`restaurant` filter hidden) -> **Confirm** the guest's `pending` booking (with note) -> open the guest ticket (`pages/reservation-ticket.html`) & `pages/dashboard.html` to show live status updated to **Confirmed** and guest cancel blocked (`409` guard) -> transition to **Complete / Check In** and observe movement into **Reservation History**.
5. **Admin Cross-Restaurant Operations & Blade CRUD:** Sign in with your local Admin account -> filter reservations across restaurants in `pages/admin.html` -> click **Manage Restaurants** (`/backend/restaurants`) to demonstrate Week 9/10 Laravel Blade Create/Read/Update/Delete persisted in MariaDB and reflected live in `/backend/api/restaurants` and `pages/explore.php`.
6. **Week 11 JWT REST API Demo (Postman / Insomnia):**
   - Ensure local `JWT_SECRET` (at least 32 characters, e.g. `openssl rand -base64 48`) is set in `backend/.env` (`JWT_ALGO=HS256`, `JWT_TTL_SECONDS=3600`).
   - **Step 1 — Obtain Token (`POST http://localhost/backend/api/jwt/login`):**
     ```json
     {
       "email": "<user-email>",
       "password": "<password>"
     }
     ```
     Response (`200 OK`): returns `access_token`, `token_type: "bearer"`, `expires_in: 3600`, and safe `user` fields (invalid credentials return uniform `401 INVALID_CREDENTIALS`).
   - **Step 2 — Access Protected API:** Send header `Authorization: Bearer <access_token>` to:
     - `GET http://localhost/backend/api/jwt/me` (`200 OK` — live DB user & token claims)
     - `GET http://localhost/backend/api/jwt/admin/reservations` (`200 OK` for `admin`/`staff` DB-scoped; `403 FORBIDDEN` for `customer`)
   - **Step 3 — Negative Checks:** Omit `Authorization` header (`401 "Unauthenticated."`) or send `Authorization: Bearer invalidtoken` / expired token (`401 "Token is invalid."` / `"Token has expired."`).

---

## 7. Git Workflow Policy

- Keep commits local on branch `main`; **do not run `git push`** unless explicitly instructed by the project owner.
- Exclude temporary test artifacts (`scratch/` is `.gitignore`d) and never commit `backend/.env` or database credentials.
