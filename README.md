# BiteMap — Culinary Adventure

**Explore Malang, One Bite at a Time.**

Aplikasi web penemuan kuliner berbasis peta interaktif (*map-first culinary discovery*), gamifikasi penjelajahan (*Culinary Quests & XP*), dan sistem reservasi meja digital untuk kawasan Kota Malang (koridor Jl. Bandung & Jl. Besar Ijen, Klojen).

---

## Ringkasan Masalah & Target Pengguna

- **Masalah yang Diselesaikan:** Pencari kuliner lokal dan wisatawan sering kesulitan menemukan restoran terkurasi beserta menu resmi, jam buka real-time, lokasi peta presisi, dan alur reservasi meja cepat tanpa tercampur marketplace pesan-antar makanan. Di sisi mitra restoran, pencatatan reservasi tamu sering tersebar dan sulit dipantau lintas peran Staff vs Admin.
- **Target Pengguna:**
  1. **Wisatawan & Pecinta Kuliner (Guest / Customer):** Menjelajah restoran di peta, mengumpulkan XP/badge, serta memesan meja langsung tanpa wajib registrasi akun.
  2. **Staff Restoran:** Memantau dan memproses antrean reservasi khusus restoran tempatnya bertugas (`PENDING` -> `CONFIRMED` / `COMPLETED` / `NO-SHOW` / `REJECTED`).
  3. **Administrator Platform:** Mengelola katalog restoran (CRUD + upload foto), pengguna, dan seluruh reservasi lintas restoran.

---

## Tech Stack

BiteMap mengusung arsitektur **Hybrid Laravel 13 + PHP Native**:

| Lapisan | Teknologi |
| :--- | :--- |
| **Frontend UI & Styling** | HTML5 Semantic, Tailwind CSS v4 (`@tailwindcss/cli`), Custom CSS Layers (`css/`), Google Font `Poppins` |
| **Client-Side Interactivity** | Vanilla JavaScript ES6+ (`js/main.js`, `js/api-studio.js`), Fetch API, `FormData`, Guest Token Wallet (`localStorage`) |
| **Peta Interaktif** | Leaflet 1.9.4 + OpenStreetMap raster tiles (tanpa API key berbayar) |
| **Lapisan PHP Native MVC** | PHP 8.2+ (`app/Controllers/`, `app/Models/`, `app/Views/`, `data/`, `api/restaurants.php`) untuk SSR halaman publik & fallback JSON API |
| **Backend Framework & API** | Laravel 13 (`backend/`), Session Cookie + CSRF selektif, Stateless JWT Bearer (`firebase/php-jwt` `HS256`), CORS (`config/cors.php`), Blade Management Console |
| **Database** | SQLite (`database/database.sqlite` siap auto-run via `migrate:fresh --seed`) & MariaDB / MySQL (`database/database.sql` tersedia untuk PHP Native) |

---

## Daftar Fitur Utama

1. **Eksplorasi Peta Dua Arah (Leaflet Culinary Atlas):** Klik marker peta (`STOP 01`–`03`) menyorot kartu restoran dan mencatat progress kunjungan; tombol *Focus on Map* & *Next Stop* menggerakkan kamera peta.
2. **Pencarian, Filter & Jam Operasional WIB:** Pencarian teks bebas, filter kategori/masakan/rating/jarak/`Open Now` zona waktu `Asia/Jakarta`, dan penyimpanan daftar favorit.
3. **Gamifikasi Culinary Quests:** 4 quest tematik Malang dengan sistem `+25 XP` deterministik anti-duplikasi (*idempotent*), 5 tingkat level (*Novice Taster* s/d *Grand Master of Malang*), dan lencana paspor kuliner.
4. **Halaman Detail Restoran:** Profil faktual, galeri foto suasana, daftar menu per kategori beserta harga, status jam buka harian, serta tombol *Check In* dan *Reserve a Table*.
5. **Reservasi Meja Guest-First & Tiket Digital:** Pemesanan meja tanpa login dengan `idempotency_key`, validasi jam buka & lead time minimal 30 menit, token privat SHA-256 (`X-Reservation-Token`), dan penyajian tiket digital (`pages/reservation-ticket.html`).
6. **Dashboard Pelanggan & Tamu (`pages/dashboard.html`):** Pemantauan dompet tiket (*Guest Token Wallet*), pemisahan jadwal *Upcoming*, *Past Reservations · Awaiting Staff Update*, dan *Reservation History*.
7. **Operasional Staff/Admin (`pages/admin.html`) & Blade CRUD (`/backend/restaurants`):** Scope otomatis berbasis role (`Admin` lintas restoran vs `Staff` khusus restoran miliknya), state machine transisi status reservasi transaksi-terkunci, unggah foto restoran (`Storage::disk('public')` + fallback `assets/`), serta panel *REST API & JWT Studio* dengan dukungan CORS lintas origin.
8. **Autentikasi Ganda:** Session Cookie + CSRF (`/backend/api/auth/*`) dan Stateless JWT Bearer (`/backend/api/jwt/login`, `/backend/api/jwt/me`, `/backend/api/restaurants*`).

---

## Akun Demo Siap Pakai (Hasil Seeding)

Seluruh akun demo otomatis terisi saat menjalankan `php artisan migrate:fresh --seed` pada environment lokal/pengembangan atau mengimpor `database/database.sql`:

| Role | Email | Password | Hak Akses & Cakupan |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@bitemap.test` | `password123` | Akses penuh lintas semua restoran, Blade CRUD (`/backend/restaurants`), REST API CRUD, dan manajemen seluruh reservasi. |
| **Staff** | `staff@bitemap.test` | `password123` | Terikat khusus pada restoran **Okiru Ramen** (`okiru-ramen`), dapat menyetujui/mengelola reservasi & profil Okiru Ramen. |
| **Customer / User** | `user@bitemap.test` | `password123` | Akun pelanggan standar untuk login portal web, melihat histori reservasi, dan menguji penolakan akses admin (`403 Forbidden`). |

> Catatan: Akun demo di atas hanya ditujukan untuk demo lokal/evaluasi (`APP_ENV=local` / `testing`) dan otomatis dilewati oleh seeder apabila `APP_ENV=production`.

---

## Cara Menjalankan Lokal

### 1. Persiapan Repository & Environment
```bash
# Salin template environment (root dan/atau backend)
cp backend/.env.example backend/.env
```
Pastikan pada `backend/.env` tersedia konfigurasi dasar (default memakai SQLite agar langsung berjalan tanpa setup MariaDB manual):
- `DB_CONNECTION=sqlite` (atau arahkan ke MariaDB/MySQL `bitemap` bila menjalankan mode XAMPP/Laragon)
- `JWT_SECRET` minimal 32 karakter acak (contoh generate: `php -r "echo base64_encode(random_bytes(32));"`)

### 2. Instalasi Dependensi & Migrasi + Seeding Database
```bash
# Install dependensi PHP Laravel
cd backend
composer install
php artisan key:generate

# Buat file SQLite kosong jika belum ada (untuk mode SQLite)
touch database/database.sqlite

# Jalankan migrasi dan isi data restoran, akun demo, serta 8 reservasi contoh
php artisan migrate:fresh --seed
php artisan storage:link
```

> **Alternatif Import SQL untuk PHP Native / MariaDB Manual:**
> Impor berkas [database/database.sql](database/database.sql) ke MariaDB/MySQL yang sudah disiapkan (`CREATE TABLE` + `INSERT INTO` lengkap restoran, 3 akun demo, dan 8 reservasi contoh tanpa trigger/stored procedure).

### 3. Build Aset Frontend (Tailwind CSS v4)
Dari root proyek:
```bash
npm install
npm run build
```

### 4. Menjalankan Server
- **Mode Laravel (`php artisan serve` dari folder `backend/`):**
  ```bash
  cd backend
  php artisan serve
  ```
  Akses konsol manajemen Blade di `/login` atau `/restaurants` dan endpoint REST API di `/api/restaurants` serta `/api/jwt/login`.
- **Mode Hybrid Apache / Nginx / Laragon / XAMPP (disarankan untuk akses penuh Frontend + Backend secara bersamaan):**
  Pasang DocumentRoot ke root proyek (untuk `index.php`, `pages/*`, `assets/*`, dan API PHP native `api/restaurants.php`), serta arahkan alias `/backend` ke `backend/public` menggunakan contoh konfigurasi [docs/xampp-apache-bitemap.conf.example](docs/xampp-apache-bitemap.conf.example).

---

## Pengujian Otomatis

```bash
# Suite PHPUnit Laravel (dari folder backend/)
php artisan test

# Rangkaian integrasi Node VM & Studio REST API (dari root proyek)
node scratch/test_api_studio_integration.mjs
node scratch/test_admin_reservation_integration.mjs
node scratch/test_reservation_integration.mjs
node scratch/test_auth_integration.mjs

# Audit MVC & API PHP Native
python scratch/test_mvc.py
python scratch/test_api.py
```

---

## Video Marketing & Pameran

- **Instagram Reels (Publik):** https://www.instagram.com/reel/DhevyN-SF7o/ — *BiteMap Culinary Adventure Showcase* (`gitkarya.rajatransform.com`)
