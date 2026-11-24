# BITEMAP — PROJECT CONTEXT & COMPREHENSIVE HANDOFF
**Dokumentasi Resmi Preservasi Konteks Proyek (Web Programming Course Project)**
*Terakhir Diperbarui: 2026-11-23 · Milestone Baseline: M5.1 (pasca M4.2 `32497df`) · Branch: `main`*

> **PENTING UNTUK AGENT / DEVELOPER BARU:**  
> Dokumen ini adalah satu-satunya sumber kebenaran (*single source of truth*) untuk proyek **BiteMap**. Dokumen ini dibuat sebelum instal ulang Windows agar developer/agent baru dapat langsung melanjutkan pengembangan tanpa kehilangan konteks historis, aturan arsitektur, atau keputusan desain yang telah disepakati.  
> **JANGAN mengubah arsitektur MVC, desain warna/tipografi, atau mereset Git commit tanpa instruksi eksplisit dari USER.**

---

## 1. Identitas & Konsep Utama Proyek

### A. Definisi Produk
- **Nama Aplikasi:** BiteMap — Culinary Adventure
- **Tagline:** *"Explore Malang, One Bite at a Time."* (sebelumnya *"Find your next favorite place."*)
- **Deskripsi:** Web application penemuan kuliner berbasis peta interaktif (*map-first culinary discovery*) dengan gamifikasi ringan (*Culinary Quests, deterministic XP, and passport badges*).
- **Cakupan Wilayah:** Kota Malang, Jawa Timur (fokus utama saat ini: Kuadran Klojen, koridor Jl. Bandung dan Jl. Besar Ijen).

### B. Batasan Konseptual (Apa itu BiteMap vs Apa yang BUKAN)
| BiteMap Adalah | BiteMap BUKAN |
| :--- | :--- |
| Platform kurasi & penemuan restoran berbasis peta | Aplikasi pesan-antar makanan (*food delivery / GoFood clone*) |
| Panduan eksplorasi kuliner dengan menu resmi & jam operasional | Marketplace e-commerce makanan dengan keranjang belanja online |
| Pengalaman berburu kuliner (*culinary quest trails*) | Kloning Google Maps murni (peta hanya lapisan pendukung penemuan) |
| Sistem reservasi meja digital langsung di tempat | Media sosial umum atau direktori direktori tanpa verifikasi faktual |

### C. Profil Restoran Terverifikasi (`data/restaurants.php`)
Saat ini terdapat **3 restoran representatif** di Kota Malang dengan data faktual hasil audit lapangan:
1. **Okiru Ramen (`okiru-ramen`):**
   - Alamat Faktual: **Jl. Bandung No. 5, Penanggungan, Kec. Klojen, Kota Malang 65113** *(CATATAN KRITIS: Jangan ubah kembali ke Soekarno Hatta; lokasi Jl. Bandung adalah lokasi faktual yang telah lolos audit).*
   - Kategori: Asian Food / Ramen Bar
   - Fitur: 10 kategori menu otentik, jam buka, titik koordinat peta presisi.
2. **Dialoogi Signature (`dialogi-signature-malang`):**
   - Alamat Faktual: **Jl. Bandung No. 40, Penanggungan, Kec. Klojen, Kota Malang 65113**
   - Kategori: Restaurant / Asian Fusion & Specialty Coffee
   - Fitur: 17 kategori menu, suasana kerja/santai (*cozy hangout*).
3. **Burger King Ijen Besar (`burger-king-ijen-besar-malang`):**
   - Alamat Faktual: **Jl. Besar Ijen No. 84, Klojen, Kota Malang 65112**
   - Kategori: Fast Food / Western
   - Fitur: Jam operasional 24 jam nonstop (*Late Night landmark*).

---

## 2. Panduan Desain & Visual Identity (LOCKED / TIDAK BOLEH DIUBAH)

Gaya visual BiteMap telah dikunci dengan arahan **Warm Editorial + Modern Discovery (Editorial Culinary Atlas)**. Jangan mengubah palette, tipografi, atau merombak UI menjadi gaya SaaS, neon cyberpunk, glassmorphism, atau e-commerce generik.

### A. Palet Warna Resmi
```css
/* Base Brand Palette */
--color-cream:       #F7F3EA; /* Background utama, tone kertas hangat, surface terang */
--color-dark:        #24211D; /* Teks utama, background seksi dark (Atlas Board & Quests) */
--color-terracotta:  #C85C3A; /* Aksen primer, tombol CTA, marker pin, badge progress */
--color-green:       #6F8064; /* Aksen sekunder (Olive), status "Open Now", success badge */
--color-white:       #FFFFFF; /* Permukaan kartu (surface cards) */
```

### B. Tipografi
- **Font Utama:** `Poppins` (Google Fonts: bobot 400 Regular, 500 Medium, 600 SemiBold, 700 Bold).
- **Fallback:** `sans-serif`.
- Menggunakan leading yang proporsional dengan masthead bergaya arsip editorial majalah kurasi kuliner (`MALANG CULINARY ARCHIVE · VOL. 01`).

### C. Karakteristik Komponen Visual
- **Cards:** Sudut melengkung halus (`rounded-xl` hingga `rounded-2xl`), border tipis elegan (`border border-dark/10` atau `border-cream/10`), shadow halus (`shadow-2xs` / `shadow-xs`).
- **Peta Interaktif:** Terintegrasi di dalam frame board gelap berlabel *"The Culinary Atlas · Klojen"* dengan pin sirkular bernomor (STOP 01, STOP 02, STOP 03) dan bar inspektor restoran terpilih di bagian bawah.
- **Quest Cards:** Kontras solid, teks deskripsi jelas (tidak dimming/transparan berlebihan), checklist item tercoret saat selesai namun badge dan judul tetap terbaca jelas.

---

## 3. Status Implementasi Fitur: Selesai vs Belum Selesai

### A. Fitur yang Sudah Selesai (Verified PASS Week 1–7)
1. **Arsitektur Vanilla PHP MVC (Week 7):**
   - Struktur folder bersih: `app/Controllers/`, `app/Models/`, `app/Views/`.
   - **Model Purity:** `app/Models/Restaurant.php`, `MenuItem.php`, dan `Quest.php` berisi 100% PHP murni tanpa string tag HTML.
   - **Controller Orchestration:** `HomeController`, `ExploreController`, `RestaurantController`, dan `ApiController`.
2. **Peta Interaktif & Sinkronisasi Dua Arah (Leaflet.js & OpenStreetMap):**
   - Halaman Home (`index.php`) dan Explore (`pages/explore.php`) terhubung dengan Leaflet 1.9.4 tanpa dependensi API key berbayar.
   - Klik marker pada peta otomatis memperbarui kartu inspektor di bawahnya dan mencatat quest visit.
   - Tombol *"Focus on Map"* pada kartu restoran otomatis mengarahkan peta (*pan/flyTo*) ke marker terkait.
   - Tombol *"Next Stop"* melakukan perputaran siklis antar spot yang aktif.
3. **Mesin Gamifikasi & Quest Deterministik:**
   - 4 quest Malang: *Malang Culinary Scout*, *Ramen & Broth Connoisseur*, *Bandung Street Artisan*, dan *Ijen 24-Hour Night Owl*.
   - Sistem XP deterministik: Setiap aksi unik (`visit:<id>`, `checkin:<id>`, `fav:<id>`) memberikan `+25 XP` tepat 1 kali (*anti-farming idempotent rule*).
   - 5 level petualang: *Novice Taster* (Lv. 1) hingga *Grand Master of Malang* (Lv. 5).
   - 4 badge paspor kuliner yang dapat dibuka.
   - Persistensi data lokal via browser `localStorage['bitemap_quest_progress']`.
   - Tombol *"Reset Demo Progress"* untuk memudahkan evaluasi dosen/penguji.
4. **REST API JSON Endpoint (`api/restaurants.php`):**
   - Mengembalikan data JSON restoran dan quest secara dinamis dengan parameter query, autocomplete, simulasi error, dan fallback statis (`api/restaurants.json`).
5. **Responsivitas Mobile Ekstrem (360×800 hingga 1366×768):**
   - Lolos uji pada viewport terkecil 360×800 tanpa horizontal overflow.
   - Header menyesuaikan dengan menyembunyikan sub-label pada `<400px` agar HUD Level/XP dan tombol burger tidak berdesakan.
   - Kontainer peta Leaflet dilindungi dengan `overflow-hidden` untuk menahan koordinat transform internal Leaflet proxy.

### B. Fitur Terimplementasi Pasca Week 7 (M2 – M5.1 Verified)
1. **Backend Laravel 13 & MariaDB (`backend/` — M2):**
   - Migrasi `restaurants`, `reservations`, dan `users` (`role` & `restaurant_id`), `RestaurantSeeder` idempoten dari `data/restaurants.php`, Blade CRUD (`/backend/restaurants`), validasi `RestaurantRequest`, serta REST API `/backend/api/restaurants`.
2. **Hidrasi Katalog Terpusat (`js/main.js` — M3.3A–M3.3C3):**
   - Homepage, Explore, Detail Restoran, dan Favorites mengambil data live dari `/backend/api/restaurants` dengan fallback berjenjang (`api/restaurants.php` -> `api/restaurants.json` -> `data` statis).
3. **Sistem Reservasi Guest-First & Token Wallet (M3.3C4–M3.3C5):**
   - `pages/reservation.html` dan `pages/reservation-ticket.html` terhubung ke `POST /backend/api/reservations`, `GET /backend/api/reservations/{bookingCode}` (header `X-Reservation-Token`), `POST /backend/api/reservations/lookup`, dan `POST /backend/api/reservations/{bookingCode}/cancel`.
   - Keamanan capability token SHA-256 satu arah, `idempotency_key` komposit per restoran, validasi jam operasional + minimum lead time 30 menit `Asia/Jakarta`, serta `localStorage['bitemap_reservation_wallet']`.
4. **Otentikasi Sesi & Otorisasi Berbasis Peran (`UserRole` — M4.1):**
   - Middleware selektif `api.stateful` (cookie sesi + CSRF) melindungi `/backend/api/auth/*`, mutasi `/backend/api/restaurants`, dan `/backend/api/admin/*` tanpa mengganggu akses publik/tamu.
   - Peran `customer`, `staff` (dibatasi ketat ke `restaurant_id` miliknya melalui `RestaurantPolicy`), dan `admin` terhubung penuh ke `pages/login.html`, `pages/register.html`, `pages/dashboard.html`, dan Blade `/backend/restaurants`.
5. **Manajemen Reservasi Staff/Admin & Siklus Hidup Lengkap (M4.2):**
   - `pages/admin.html` terhubung langsung ke `/backend/api/admin/reservations*` dengan `ReservationPolicy`, transaksi database `lockForUpdate()`, dan transisi state machine `pending -> confirmed / rejected / cancelled -> completed / no_show / cancelled`.
   - `pages/reservation-ticket.html` dan `pages/dashboard.html` menyinkronkan status terbaru dan menonaktifkan pembatalan tamu pada booking berstatus `confirmed` (`409 INVALID_STATUS_TRANSITION`).
6. **Hardening & Kesiapan Demo Akademik (M5.1 — CLOSED):**
   - **`L-01`:** Notifikasi non-blokir pada `dashboard.html` untuk membedakan entri dompet token yang tidak lagi cocok di server dengan kegagalan jaringan/rate-limit sementara (tanpa menghapus entri otomatis atau membocorkan token).
   - **`L-02`:** Klasifikasi jadwal berbasis `Asia/Jakarta` (`isReservationSchedulePast`) menampilkan seksi `Past Reservations · Awaiting Staff Update` terpisah dari `Upcoming Reservation` dan `Reservation History` tanpa mengubah status DB secara sepihak.
   - **`L-03`:** Template konfigurasi Apache terdokumentasi di `docs/xampp-apache-bitemap.conf.example` + dukungan opsional `BITEMAP_FRONTEND_URL`.
7. **Autentikasi JWT Aditif untuk REST API (Week 11 / Sprint 09 — `W11-JWT`):**
   - Menggunakan library `firebase/php-jwt` (`HS256`) tanpa mengganti autentikasi sesi cookie + CSRF (`auth:web` / `api.stateful`).
   - Endpoint baru di `routes/api.php`: `POST /backend/api/jwt/login` (`JwtAuthController::login`), `GET /backend/api/jwt/me` (`auth.jwt`), serta `GET /backend/api/jwt/admin/reservations` dan `GET /backend/api/jwt/admin/reservations/{bookingCode}` (`auth.jwt` + `role:admin,staff` + scoping DB `ReservationPolicy`).
   - `AuthenticateJwt` memvalidasi token `Authorization: Bearer <token>` (`iss`, `sub`, `iat`, `nbf`, `exp`, signature `HS256` dengan `JWT_SECRET`), memuat ulang `User` dari MariaDB, dan menolak token kosong/malformed/invalid/expired dengan `HTTP 401`.

### C. Ruang Lingkup Opsional Belum Diimplementasikan (Di Luar Batas M5.1)
- **M4.3 (Opsional):** Penautan histori reservasi/favorit ke `reservations.user_id` lintas perangkat untuk customer login.
- **M5.2 (Opsional):** Normalisasi array JSON menu & quest menjadi tabel relasional terpisah di MariaDB.
- **Deployment Lingkungan Produksi Eksternal:** Verifikasi saat ini terbatas pada **XAMPP Apache + MariaDB lokal**.

---

## 4. Struktur Folder & Peran Setiap Direktori

```text
BiteMap/
├── index.php                       # Entry point MVC Homepage -> HomeController::index()
├── index.html                      # Mirror snapshot statis dari Homepage (disinkronkan)
├── package.json                    # Konfigurasi npm devDependencies (Tailwind CSS v4)
├── package-lock.json               # Lockfile dependensi npm
├── README.md                       # Dokumentasi publik proyek
├── PROJECT_CONTEXT.md              # [DOKUMEN INI] Konteks preservasi lengkap proyek
├── BITEMAP_HANDOFF.md              # Dokumen handoff awal produk (referensi historis)
│
├── app/                            # Lapisan Arsitektur MVC (PHP 8.2+)
│   ├── Controllers/
│   │   ├── HomeController.php      # Controller untuk beranda (index.php)
│   │   ├── ExploreController.php   # Controller untuk eksplorasi peta & filter (pages/explore.php)
│   │   ├── RestaurantController.php# Controller detail restoran & banner quest (pages/restaurant.php)
│   │   └── ApiController.php       # Controller REST API JSON (api/restaurants.php)
│   ├── Models/
│   │   ├── Restaurant.php          # Domain model Restoran (pure OOP, no HTML)
│   │   ├── MenuItem.php            # Domain model Menu Item (pure OOP, no HTML)
│   │   └── Quest.php               # Domain model Quest & Badges (pure OOP, no HTML)
│   └── Views/
│       ├── home/
│       │   └── index.php           # Template tampilan Homepage (Editorial Culinary Atlas)
│       ├── explore/
│       │   └── index.php           # Template tampilan split-screen Explore & Peta
│       ├── restaurant/
│       │   ├── show.php            # Template detail restoran, jam buka, galeri & menu
│       │   └── not-found.php       # Tampilan HTTP 404 jika ID restoran tidak valid
│       ├── layouts/
│       │   ├── header.php          # Header bersama (navigasi, logo, HUD Level/XP, mobile menu)
│       │   └── footer.php          # Footer bersama & script tag Leaflet/main.js
│       └── partials/
│           ├── restaurant-card.php # Komponen kartu restoran (grid list)
│           ├── quest-card.php      # Komponen kartu quest (checklist objektif & reward)
│           └── menu-item.php       # Komponen baris item menu makanan/minuman
│
├── api/
│   ├── restaurants.php             # Script endpoint REST API JSON -> ApiController
│   └── restaurants.json            # Fallback JSON statis dataset restoran & quest
│
├── assets/                         # Asset gambar terverifikasi
│   └── restaurants/
│       ├── okiru-ramen/            # Foto menu & suasana otentik Okiru Ramen
│       ├── dialogi-signature-malang/# Foto menu & profil Dialoogi Signature
│       └── burger-king-ijen-besar-malang/ # Foto eksterior & menu BK Ijen
│
├── classes/                        # Loader backward-compatibility untuk include lawas
│   ├── Restaurant.php              # Bridge ke app/Models/Restaurant.php
│   └── MenuItem.php                # Bridge ke app/Models/MenuItem.php
│
├── css/
│   ├── style.css                   # Custom legacy styles & tokens
│   └── responsive.css              # Aturan media queries legacy
│
├── data/
│   ├── restaurants.php             # Dataset array kanonikal PHP 3 restoran Malang
│   └── quests.php                  # Dataset array kanonikal PHP 4 Culinary Quests & Badges
│
├── docs/
│   ├── curriculum_compliance_week1-7.md # Laporan audit kepatuhan kurikulum Week 1-7 (PASS)
│   ├── Menu Okiru.pdf              # Dokumen PDF menu resmi Okiru Ramen
│   ├── BiteMap_Okiru_Ramen_Profile_Reference_v1.docx # Dokumen referensi profil
│   ├── xampp-apache-bitemap.conf.example # Template konfigurasi XAMPP Apache VirtualHost & Alias
│   └── analysis/BITEMAP_ACADEMIC_ALIGNMENT_AND_ROADMAP.md # Analisis roadmap Week 9–10
│
├── backend/                        # Backend Laravel 13 + MariaDB + PHPUnit (M2, M3.3C5, M4.1, M4.2, W11-JWT)
│   ├── app/                        # Controllers (Web & API + JwtAuthController), Enums, Policies, Middleware (auth.jwt, role), Services (JwtTokenService), Models
│   ├── database/                   # Migrations & Idempotent Seeders (RestaurantSeeder, UserSeeder)
│   ├── public/.htaccess            # RewriteBase /backend/ untuk Apache Alias/VHost
│   ├── resources/views/            # Blade Auth & Restaurant CRUD (/backend/restaurants)
│   ├── routes/                     # web.php & api.php (api.stateful + auth.jwt + role:admin,staff)
│   └── tests/                      # Unit & feature tests including JwtAuthenticationTest (SQLite in-memory via phpunit.xml)
│
├── includes/                       # Helper functions prosedural
│   ├── functions.php               # Fungsi helper murni (e(), formatRupiah(), isOpenNow())
│   ├── header.php                  # Bridge ke app/Views/layouts/header.php
│   └── footer.php                  # Bridge ke app/Views/layouts/footer.php
│
├── js/
│   ├── main.js                     # Logika client-side (Leaflet sync, Quest engine, API fetch)
│   └── config.local.example.js     # Template API key Geoapify opsional
│
├── pages/
│   ├── explore.php                 # Entry point MVC Explore
│   ├── restaurant.php              # Entry point MVC Detail Restoran (?id=...)
│   ├── explore.html                # Snapshot statis Explore (JANGAN sembarangan ditimpa)
│   ├── restaurant.html             # Snapshot statis detail restoran
│   ├── dashboard.html              # Profil, XP/Badges, Wallet sync (L-01/L-02), Favorites & Profile Auth
│   ├── reservation.html            # Formulir reservasi live terhubung ke POST /backend/api/reservations
│   ├── reservation-ticket.html     # Tiket reservasi live & pembatalan token (X-Reservation-Token)
│   ├── login.html                  # Halaman sign-in Laravel session + CSRF (Customer/Staff/Admin)
│   ├── register.html               # Halaman registrasi customer Laravel + validasi server
│   └── admin.html                  # Console operasional reservasi live Staff & Admin (M4.2)
│
├── scratch/                        # [DI-BACKUP / .gitignore] Script otomasi pengujian & QA
│   ├── test_mvc.py                 # Uji syntax PHP, model purity, 10 dynamic MVC routes
│   ├── test_api.py                 # Uji 7 endpoint legacy REST API JSON
│   ├── test_quest_engine.mjs       # Uji simulasi mesin XP, level progression, badge unlock
│   ├── test_badge_favorite_audit.py# Uji audit visual card layout & zero overlap
│   ├── test_acceptance_flows.mjs   # Uji acceptance flow (alamat Okiru, pin, Next Stop)
│   ├── test_live_functional_flows.mjs # Uji flow browser live via Chrome DevTools Protocol
│   ├── test_catalog_store.mjs      # Uji frontend Catalog Store hydration & fallback
│   ├── test_favorites_safety.mjs   # Uji preservasi favorites lintas sumber data
│   ├── test_home_integration.mjs   # Uji integrasi Homepage + Atlas live
│   ├── test_explore_integration.mjs# Uji integrasi Explore + filter + peta
│   ├── test_detail_integration.mjs # Uji integrasi Detail Restoran + jam WIB + CTA
│   ├── test_reservation_integration.mjs # Uji reservasi M3.3C4–C5, Wallet, Idempotency & Security
│   ├── test_auth_integration.mjs   # Uji Auth & RBAC frontend M4.1
│   ├── test_admin_reservation_integration.mjs # Uji portal Staff/Admin M4.2 & Guest Sync
│   ├── test_m51_hardening.mjs      # Uji regresi M5.1 hardening (L-01, L-02, L-03)
│   ├── capture_cdp_true_viewports.mjs # Tool screenshot akurat 360/390/768/1366 via CDP
│   └── sync_home_only.py           # Tool sinkronisasi index.html khusus homepage
│
└── src/
    ├── input.css                   # Entry point Tailwind CSS v4 & @theme tokens
    └── output.css                  # Hasil kompilasi Tailwind CSS v4 untuk browser
```

---

## 5. Keputusan Arsitektur & Catatan Teknis Kritis (*Gotchas & Quirks*)

Developer atau agent baru **wajib memperhatikan poin-poin berikut** agar tidak terjebak masalah yang pernah diselesaikan:

1. **Aturan Model Purity (Week 7 MVC Rule):**
   - Seluruh file di `app/Models/` dan `includes/functions.php` **HARAM** mengandung string HTML, echo markup, atau inline style.
   - Presentasi HTML hanya boleh berada di `app/Views/`. Pelanggaran aturan ini akan menggugurkan audit kurikulum.
2. **Keterbatasan Ukuran Window Chrome di Windows (Win32 Headless Artifact):**
   - Di OS Windows, `chrome.exe` headless memiliki batas minimum window width sebesar **504px**.
   - Menjalankan CLI `--window-size=360,800 --screenshot=...` menyebabkan Chrome me-render layout pada lebar 504px lalu memotong (*crop*) gambar di 360px, sehingga elemen di kanan tampak terpotong semu padahal layout responsifnya benar.
   - Pengujian viewport 360px yang valid harus menggunakan Chrome DevTools Protocol (`Emulation.setDeviceMetricsOverride` seperti pada `scratch/diagnose_true_360.mjs` atau `scratch/capture_cdp_true_viewports.mjs`).
3. **Koordinat Ekstrem Leaflet Proxy & `overflow-hidden`:**
   - Leaflet secara internal menempatkan elemen `.leaflet-proxy` dengan koordinat CSS transform hingga jutaan pixel (`6,818,640px`).
   - Kontainer peta (`#home-discovery-map`) **harus selalu memiliki class `overflow-hidden`** agar koordinat proxy tidak menyebabkan scrollbar horizontal liar pada browser.
4. **Larangan Global Overflow-X Suppression:**
   - Di `src/input.css`, jangan pernah menambahkan `html, body { overflow-x: hidden; }`.
   - Mengapa? Aturan global tersebut hanya menutupi cacat layout secara pasif. Layout BiteMap harus naturally fluid dan fit tanpa suppression global.
5. **Sensitivitas Snapshot `pages/explore.html`:**
   - File `pages/explore.html` adalah snapshot referensi. **Jangan menjalankan script penimpa snapshot otomatis tanpa filter**, karena fungsi `isOpenNow()` akan mengevaluasi status buka/tutup berdasarkan jam sistem saat script dijalankan (misal dini hari akan mengubah "Open Now" menjadi "Closed"), yang menyebabkan perubahan git yang tidak diinginkan (*unrelated diff*).
6. **Alamat Okiru Ramen yang Sah:**
   - Alamat Okiru Ramen yang benar dan diverifikasi adalah **Jl. Bandung No. 5, Klojen**. Jangan pernah mengembalikannya ke Soekarno Hatta.
7. **Pemisahan Tombol Favorite dan Badge STOP:**
   - Pada kartu restoran, badge nomor urut rute (*STOP 01*) terletak di kiri atas atau dalam metadata, sedangkan tombol Favorite (*Heart ♥*) terletak di kanan bawah gambar makanan dengan pemisahan vertikal >170px untuk mencegah tumpang tindih (*overlap*).

---

## 6. Cara Menjalankan, Membangun & Menguji Proyek

### A. Prasyarat Lingkungan
- **PHP:** Versi 8.2+ (diverifikasi pada PHP 8.4 via XAMPP dan WSL Ubuntu).
- **MariaDB:** MariaDB lokal via XAMPP (`bitemap` sebagai database pengembangan kanonikal).
- **Apache XAMPP + `mod_rewrite`:** Dikonfigurasi menggunakan `docs/xampp-apache-bitemap.conf.example` (`http://bitemap.test/` VirtualHost atau `http://localhost/BiteMap/` + `/backend/` Alias).
- **Node.js & npm:** Node 20+ (`@tailwindcss/cli` v4 untuk build CSS dan VM suite).
- **Python 3 & Google Chrome:** Tersedia untuk pengujian legacy MVC/API dan Chrome DevTools Protocol.

### B. Menjalankan Stack Lokal & Setup Database
1. Pastikan modul **Apache** dan **MySQL (MariaDB)** di XAMPP Control Panel aktif.
2. Untuk inisialisasi database baru yang kosong, gunakan file konfigurasi `backend/.env` (`DB_DATABASE=...`) dan jalankan:
   ```bash
   cd /mnt/d/Development/BiteMap/backend
   php artisan migrate --seed
   ```
   *(Jangan jalankan `migrate:fresh` terhadap database yang berisi data penting. Akun demo hanya di-seed bila env var `BITEMAP_DEMO_*_PASSWORD` diisi pada mode lokal, atau dibuat manual dengan `php artisan bitemap:create-user`.)*
3. Buka di browser:
   - Alias XAMPP Localhost: `http://localhost/BiteMap/index.php` & Laravel `/backend/restaurants` (`http://localhost/backend/restaurants`)
   - Atau VirtualHost: `http://bitemap.test/index.php` & `http://bitemap.test/backend/restaurants`

### C. Mengompilasi CSS (Tailwind v4)
Jika mengubah class Tailwind di template atau JS:
```powershell
npm install
npm.cmd run build:css
```

### D. Menjalankan Seluruh Suite Pengujian Otomatis
```powershell
# 1. Laravel PHPUnit (via WSL Ubuntu):
wsl -d Ubuntu -e bash -lc "cd /mnt/d/Development/BiteMap/backend && php artisan test"

# 2. Python Legacy MVC, REST API & Visual Audits:
python scratch/test_mvc.py
python scratch/test_api.py
python scratch/test_badge_favorite_audit.py

# 3. Node Integration & M5.1 Hardening Suites:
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

---

## 7. Status Git & Instruksi Workflow

- **Branch Aktif:** `main`
- **Riwayat Milestone Lokal Terbaru:** `M2` -> `M3.3A–C4` (`12fe9f0`) -> `M3.3C5` (`ee2e983`) -> `M4.1` (`bcea91e`) -> `M4.2` (`32497df`) -> `M5.1` (dalam penyelesaian)
- **Kebijakan Remote Push:** **JANGAN MELAKUKAN `git push`** kecuali diperintahkan langsung oleh USER. Semua commit sengaja dipertahankan secara lokal untuk menjaga alur kerja tugas kuliah.
- **Kebijakan Perubahan:** Jika memperbarui utility Tailwind di template/JS, compile ulang CSS via `npm.cmd run build:css`. File di `scratch/` diabaikan oleh `.gitignore`. Jangan pernah menimpa `pages/explore.html` atau menjalankan destructive DB command pada database `bitemap`.

---

## 8. Panduan Pemeliharaan Pasca-M5.1

1. **Verifikasi Lingkungan:** Pastikan Apache + MariaDB XAMPP aktif, cek `C:\xampp\apache\bin\httpd.exe -t`, jalankan `php artisan test`, dan pastikan tidak ada regression pada `scratch/test_*.mjs` dan `scratch/test_mvc.py`.
2. **Keamanan Data & Kredensial:** Jangan pernah menaruh password default atau kredensial admin/staff di seeder, frontend JS, atau repository Git.
3. **Pertahankan Kebersihan Codebase & Visual Identity:** Tetap pertahankan nol dependensi framework JS di frontend, kontras palet Cream/Dark/Terracotta/Olive, dan kepatuhan responsivitas 360×800 tanpa global `overflow-x: hidden`.
