# BITEMAP — ACADEMIC ALIGNMENT & DEVELOPMENT ROADMAP RECONSTRUCTION

- **Document Type:** Comprehensive Academic Alignment Audit & Evidence-Based Roadmap Reconstruction
- **Project:** BiteMap — Restaurant Discovery & Reservation Platform (Malang, East Java)
- **Project Root:** `D:\Development\BiteMap`
- **Laravel Backend Root:** `D:\Development\BiteMap\backend`
- **Authoritative Academic References:**
  - `docs/academic-reference/PEMROGRAMAN WEB -2-.pptx` through `PEMROGRAMAN WEB -7-.pptx` (*Weeks 2–7: HTML/CSS, JS/DOM/Tailwind, REST API/Fetch, Procedural PHP, OOP PHP, Vanilla MVC*; note: Week 1 and Week 8 PPTs are not present in `docs/academic-reference/`)
  - `docs/academic-reference/PEMROGRAMAN WEB -9-.pptx` (*Pertemuan 9: Laravel + CRUD + Database — Sprint 07*, 15 slides)
  - `docs/academic-reference/PEMROGRAMAN WEB -10-.pptx` (*Pertemuan 10: Controller, Routing & Validation + RESTful API — Sprint 08*, 21 slides)
  - `docs/academic-reference/PEMROGRAMAN WEB -11-.pptx` (*Pertemuan 11: JWT Authentication with Laravel — Sprint 09*, 18 slides)
  - `docs/curriculum_compliance_week1-7.md` (*Weeks 1–7 Curriculum Compliance Audit — Sprint 01 to Sprint 06*)
  - `BITEMAP_HANDOFF.md`, `README.md`, & `PROJECT_CONTEXT.md` (*Product Context, Master Roadmap & M5.1 Operational Baseline*)
- **Baseline & Milestone Progression:** Downstreams of closed M5.1 (`34e221b`) and `236b571` (`fix(auth): resolve Blade Customer Portal URL from frontend_home_url`) on branch `main`, extended by Week 11 / Sprint 09 (`W11-JWT`).
- **Analysis Date:** 2026-11-20 *(Synchronized to M5.1 `34e221b`, post-M5.1 `236b571`, and Week 11 `W11-JWT` on 2026-11-25)*
- **Audit Mode:** Evidence-Based Codebase & Slide Visual Inspection

---

## 1. Executive Summary

This report evaluates the alignment between the actual **BiteMap** codebase (through completed milestone **M5.1**, commit `34e221b`) and the academic curriculum requirements defined in the **Week 9 (`PEMROGRAMAN WEB -9-.pptx`)** and **Week 10 (`PEMROGRAMAN WEB -10-.pptx`)** course presentations (building on the Weeks 1–7 foundation), and documents the completed milestone roadmap through **M5.1**.

### Key Findings

1. **Week 9 (Pertemuan 9 — *Laravel + CRUD + Database / Sprint 07*) & Week 10 (Pertemuan 10 — *Controller, Routing & Validation + RESTful API / Sprint 08*) Core Technical Requirements Are Substantially Exceeded:**
   - The course presentations use a reference teaching project (*PresidentKu — Program Management*) to mandate the transition from manual Vanilla PHP MVC (Week 7 / Sprint 06) to a **Laravel Framework + Relational Database + Eloquent ORM + Full CRUD + Form Validation + RESTful JSON API** architecture across BiteMap's domains:
     1. **Restaurant Domain (`Restaurant` — Completed in M2 & M3.3A–M3.3C3, hardened with RBAC in M4.1):** Full MariaDB migration (`2026_11_17_000001_create_restaurants_table.php`), idempotent seeder (`RestaurantSeeder`), Eloquent model (`App\Models\Restaurant`), policy-protected Web Blade CRUD controller (`App\Http\Controllers\RestaurantController` with `index`, `create`, `store`, `show`, `edit`, `update`, `destroy`), REST API controller (`App\Http\Controllers\Api\RestaurantController`), and FormRequest validation (`RestaurantRequest`).
     2. **Reservation Domain (`Reservation` — Completed in M3.3C4, M3.3C5 & M4.2):** Full MariaDB migration (`2026_11_17_000002_create_reservations_table.php`) with foreign keys (`restaurant_id`, nullable `user_id`), Eloquent relationship (`Restaurant::hasMany(Reservation)` / `Reservation::belongsTo(Restaurant)`), domain status state machine (`ReservationStatus` enum), FormRequest validation (`StoreReservationRequest`, `LookupReservationsRequest`, `CancelReservationRequest`, `AdminReservationIndexRequest`, `UpdateReservationStatusRequest`), guest & staff/admin REST API controllers (`ReservationController`, `AdminReservationController`), and full frontend integration (`pages/reservation.html`, `pages/reservation-ticket.html`, `pages/dashboard.html`, `pages/admin.html`, `js/main.js`).
     3. **Authentication & Role Authorization (`User` / `UserRole` — Completed in M4.1):** Non-destructive `users` migration (`2026_11_20_000001_add_role_and_restaurant_id_to_users_table.php`), `UserRole` enum (`customer`, `staff`, `admin`), selective `api.stateful` cookie-session + CSRF middleware, `AuthController` + `WebAuthController`, `RestaurantPolicy` + `ReservationPolicy` + `EnsureUserHasRole`, and live `pages/login.html`, `pages/register.html`, `pages/dashboard.html`, and Blade `/backend/restaurants` sign-in.

2. **Resolution Status of Previously Identified Gaps (`2026-11-20` → `M5.1` `34e221b`):**
   - **Gap G-01 (Git Commit Hygiene — RESOLVED Locally):** M3.3C5 (`ee2e983`), M4.1 (`bcea91e`), M4.2 (`32497df`), and M5.1 (`34e221b`) have all been committed locally on branch `main` (kept local without `git push` per `AGENTS.md`; local untracked reference/diff files remain preserved in the working tree).
   - **Gap G-02 (Staff/Admin Reservation Lifecycle & `pages/admin.html` — RESOLVED in M4.2 `32497df`):** `AdminReservationController`, `ReservationPolicy`, transaction-locked `Reservation::applyOperatorTransition()`, and live `pages/admin.html` operational console now complete the full lifecycle (`pending` → `confirmed` / `rejected` / `cancelled` → `completed` / `no_show`), synchronized live with `pages/reservation-ticket.html` and `pages/dashboard.html`.
   - **Gap G-03 (Customer & Staff Auth / Authorization — RESOLVED in M4.1 `bcea91e`):** `pages/login.html`, `pages/register.html`, `pages/dashboard.html`, API mutation routes, and Blade `/backend/restaurants` are all backed by real Laravel session + CSRF authentication and role/ownership policies, while guest discovery and guest reservations remain 100% accessible without login.
   - **Gap G-04 (`L-01`, `L-02`, `L-03` Edge-Case Hardening — RESOLVED in M5.1 `34e221b` + Post-M5.1 Link Fix):** `L-01` wallet mismatch vs. outage notices, `L-02` Asia/Jakarta `Past Reservations · Awaiting Staff Update` section, and `L-03` reproducible XAMPP Apache config (`docs/xampp-apache-bitemap.conf.example`, `BITEMAP_FRONTEND_URL` across `app.blade.php` & `login.blade.php`) are implemented.
   - **Remaining Optional / Out-of-Scope Items (By Design):** Optional post-M5.1 enhancements `M4.3` (linking `reservations.user_id`/favorites per logged-in customer across devices) and `M5.2` (normalizing JSON `menu`/`gallery` and `data/quests.php` into separate MariaDB tables), plus external cloud deployment, remain unimplemented by design.

3. **Current Milestone Baseline (`M5.1` Complete & Closed + Additive Week 11 Continuation `W11-JWT`):**
   - All mandatory product milestones (`M2`, `M3.3A–C5`, `M4.1`, `M4.2`, `M5.1` commit `34e221b` + follow-up `236b571`) remain **COMPLETE and CLOSED** (not reopened).
   - **Week 11 / Sprint 09 (`W11-JWT`):** Added stateless Bearer JWT authentication (`firebase/php-jwt ^7.2`, `HS256`, `POST /api/jwt/login`, `auth.jwt` middleware, `GET /api/jwt/me`, and scoped `GET /api/jwt/admin/reservations*`) as an additive REST API mechanism while keeping M4.1 session/CSRF auth, public catalog reads, guest reservations, and role/ownership policies intact.

---

## 2. Week 9 Presentation Requirements Extraction (`docs/academic-reference/week9.pptx`)

> **Source Note:** Every slide in `week9.pptx` (15 slides total; note that slides 13–15 are visually titled *"Slide 14"*, *"Slide 15"*, and *"Slide 16"* inside the graphic headers) was visually inspected from the extracted slide PNGs (`ppt/media/image1.png` through `image15.png`). The presentation uses *"PresidentKu — Program Management"* (`programs` table / `Program` model) as the course's illustrative case study; each student/team applies the exact same concepts to their own semester product (**BiteMap**).

### A. Course Metadata & Learning Objectives (Week 9 / Pertemuan 9)
- **Header Label:** `Pertemuan 9 — Web Programming`
- **Title:** `LARAVEL + CRUD + DATABASE`
- **Theme:** *Build the [Project] Data Management* (*"From MVC to Framework"*)
- **Fokus Pertemuan (Learning Focus — Slide 1):**
  - *"Mahasiswa mulai berpindah dari PHP MVC manual ke framework untuk membangun aplikasi yang lebih terstruktur."* (Students transition from manual PHP MVC to a framework to build a more structured application.)
- **Materi Utama (Core Topics — Slide 1):**
  1. Pengenalan framework (Framework introduction)
  2. Laravel sebagai framework PHP (Laravel as a PHP framework)
  3. Struktur project Laravel (Laravel project directory structure)
  4. Database configuration (`.env` / database connection)
  5. Migration (Defining database schema in code)
  6. Database table (Physical relational table creation)
  7. Model (Domain representation class)
  8. Eloquent ORM (Object-Relational Mapping queries)
  9. CRUD dasar (Basic Create, Read, Update, Delete operations)
  10. Relasi sederhana antara data dan Model (Simple relationship between database tables and Models)
  11. Menampilkan data dari database (Rendering database records in views instead of hardcoded HTML/arrays)
- **Explicit Scope Boundary Note (Catatan — Slide 1):**
  - *"Belum fokus pada Controller, Routing, dan Validation secara mendalam karena itu masuk materi berikutnya pada Pertemuan 10."* (Deep focus on Controller, Routing, and Validation is deferred to Week 10 / Pertemuan 10.)

### B. Slide-by-Slide Concept & Technical Breakdown (Week 9)

| Slide # (File) | Slide Title | Extracted Concepts, Code Patterns & Visual Diagrams |
|---|---|---|
| **Slide 1** (`image1.png`) | **LARAVEL + CRUD + DATABASE** | Transition diagram: `PHP MVC (MODEL / VIEW / CONTROLLER) → FRAMEWORK → LARAVEL → APPLICATION`. Lists the 11 core topics above and the Week 10 boundary note. |
| **Slide 2** (`image2.png`) | **Laravel Application Structure** | Directory tree & roles: `app/` (main app code: Model, Controller, etc.), `app/Models/` (Eloquent models interacting with DB), `database/` (migrations, seeders, etc.), `database/migrations/` (table structure definitions), `resources/` (frontend views, layouts, assets), `resources/views/` (Blade templates), `routes/` (URL routing definitions), `public/` (`index.php`, public CSS/JS/images accessible by browser). Tip: *"Fokusnya bukan menghafal seluruh folder, tetapi memahami di mana bagian aplikasi ditempatkan."* |
| **Slide 3** (`image3.png`) | **Route pada Laravel** | Flow: `URL (Permintaan dari pengguna) → ROUTE (Mencocokkan URL dan menjalankan kode route) → RESPONSE (Mengembalikan hasil)`. Code example in `routes/web.php`: `use Illuminate\Support\Facades\Route; Route::get('/program', function () { return '...'; });`. |
| **Slide 4** (`image4.png`) | **Model pada Laravel** | Flow: `MODEL (Merepresentasikan struktur data dalam bentuk class) → ELOQUENT (Mengelola data menggunakan Eloquent ORM) → DATABASE (Menyimpan data pada tabel di database)`. Code example: `class Program extends Model { protected $fillable = ['nama', 'deskripsi']; }`. |
| **Slide 5** (`image5.png`) | **Migration pada Laravel** | Flow: `MIGRATION (Menjalankan file migration untuk membuat struktur tabel) → TABLE (Membuat tabel sesuai definisi di migration) → DATABASE (Tabel disimpan di database)`. Code example: `Schema::create('programs', function (Blueprint $table) { $table->id(); $table->string('nama'); $table->text('deskripsi'); $table->timestamps(); });`. |
| **Slide 6** (`image6.png`) | **Eloquent ORM pada Laravel** | Flow: `PHP (Kode PHP menggunakan Model Eloquent) → ELOQUENT (Mengelola data menggunakan Eloquent ORM) → DATABASE (Eloquent berkomunikasi dengan database) → OBJECT (Hasil data dikembalikan dalam bentuk object)`. Code examples: `Model::all()`, `Model::find(1)`, `Model::create([...])`. |
| **Slide 7** (`image7.png`) | **CRUD pada Laravel** | Flow: `CREATE (Menambahkan data) → READ (Mengambil dan menampilkan data) → UPDATE (Mengubah data yang sudah ada) → DELETE (Menghapus data)`. Applied to domain entity management (Tambah, Tampilkan, Edit, Hapus). |
| **Slide 8** (`image8.png`) | **Alur Laravel hingga Menampilkan Data** | End-to-end request flow: `USER → LARAVEL → MODEL → ELOQUENT → DATABASE → DATA → VIEW → HTML → USER`. Curriculum progression diagram: `Week 5: PHP → Week 6: OOP → Week 7: MVC → Week 9: Laravel → Database → CRUD`. |
| **Slide 9** (`image9.png`) | **Sprint 07: Build Data Management** | **Tujuan Sprint:** Move data management from manual PHP to `Laravel + Database`. **Fokus Sprint:** Manage real project domain data in Laravel (not just an empty boilerplate install). **Target Pipeline:** `Laravel Project → Database → Migration → Model → Eloquent → CRUD → Application Data`. |
| **Slide 10** (`image10.png`) | **Task 01: Create Database Structure** | Create migration (`Schema::create(...)` with `id`, domain columns, `timestamps`), run `php artisan migrate`, verify table and columns exist in database with zero migration errors. |
| **Slide 11** (`image11.png`) | **Task 02: Build Model** | Create Eloquent Model (`app/Models/...`) extending `Illuminate\Database\Eloquent\Model`, define `protected $fillable`, verify `Model::all()` (returns many objects), `Model::find(1)` (returns single object), and `Model::create([...])` (persists to DB). |
| **Slide 12** (`image12.png`) | **Task 03: Build CRUD** | Integrate Laravel, Migration, Database, Model, Eloquent, and CRUD into a working data management feature (`CREATE`, `READ`, `UPDATE`, `DELETE` UI + DB persistence). **Prinsip penting:** *"Data yang ditampilkan harus berasal dari database, bukan ditulis langsung di HTML."* (Displayed data must come from the database, not hardcoded in HTML.) |
| **Slide 13** (`image13.png`, labeled *Slide 14*) | **Demo: Show Your Application** | 6-point demonstration rubric: `01 Database` (show physical table & rows), `02 Create` (submit form → row count increases in DB), `03 Read` (table/list displays DB records), `04 Update` (edit form → row updates in DB), `05 Delete` (confirm & delete → row removed from DB), `06 Code` (show Migration, Model `$fillable`, and Eloquent usage). |
| **Slide 14** (`image14.png`, labeled *Slide 15*) | **Review: What Did You Learn?** | Comparison table (`PHP MVC Manual` vs `Laravel`: `PHP manual → Laravel`, `MVC dibuat sendiri → Struktur framework`, `Query database manual → Eloquent`, `Struktur bebas → Struktur project Laravel`, `Data manual → Database`, `PHP→HTML → Laravel→View`). Reflection questions on Migration, Model, Eloquent, `all()` vs `find(1)`, and CRUD. Core takeaway: `DATA TIDAK LAGI HARD-CODE → DATA TERSIMPAN DI DATABASE → DIBACA LARAVEL → DITAMPILKAN`. |
| **Slide 15** (`image15.png`, labeled *Slide 16*) | **Sprint 07 Complete (Checklist)** | **6-Category Completion Checklist:**<br>1. **Laravel:** Laravel project berjalan; Database terkoneksi.<br>2. **Database:** Migration dibuat; Table tersedia; Struktur table benar.<br>3. **Model:** Model dibuat; `$fillable` dibuat; Eloquent digunakan.<br>4. **CRUD:** `CREATE`, `READ`, `UPDATE`, `DELETE`.<br>5. **Integration:** Data berasal dari database; Data tampil pada aplikasi; Tidak menggunakan hard-code; Tidak merusak halaman sebelumnya.<br>6. **Git:** Commit; Push; Repository ter-update. |

---

## 3. Week 10 Presentation Requirements Extraction (`docs/academic-reference/week10.pptx`)

> **Source Note:** Every slide in `week10.pptx` (21 slides total, `ppt/media/image1.png` through `image21.png`) was visually inspected.

### A. Course Metadata & Learning Objectives (Week 10 / Pertemuan 10)
- **Header Label:** `Pertemuan 10 — Web Programming`
- **Title:** `Controller, Routing & Validation` (+ `RESTful API`)
- **Subtitle (Slide 1):** *"Mengatur alur request, memproses data, dan memastikan input pengguna valid."* (Managing request flow, processing data, and ensuring user input is valid.)
- **Progression from Week 9 to Week 10 (Slide 2 — *From CRUD to Application Flow*):**
  - **Week 9:** `Migration → Model → Eloquent → CRUD`
  - **Week 10:** `USER → ROUTE → CONTROLLER → MODEL → DATABASE → VIEW → USER` (plus RESTful API flow returning JSON responses).

### B. Slide-by-Slide Concept & Technical Breakdown (Week 10)

| Slide # (File) | Slide Title | Extracted Concepts, Code Patterns & Visual Diagrams |
|---|---|---|
| **Slide 1** (`image1.png`) | **Pertemuan 10: Controller, Routing & Validation** | Title slide establishing the three pillars: request flow orchestration, data processing, and input validation. |
| **Slide 2** (`image2.png`) | **From CRUD to Application Flow** | Side-by-side architecture evolution from Week 9 (`Migration → Model → Eloquent → CRUD`) to Week 10 (`USER → ROUTE → CONTROLLER → MODEL → DATABASE → VIEW → USER`). |
| **Slide 3** (`image3.png`) | **Apa Itu Controller?** | Definition: *"Controller adalah bagian aplikasi yang menangani request dan mengatur proses sebelum menghasilkan response."* Flow: `REQUEST → CONTROLLER → PROCESS (Mengakses model, memproses data) → RESPONSE (view/JSON)`. Focus: `Controller = pengatur alur aplikasi`. |
| **Slide 4** (`image4.png`) | **Routing** | Definition: *"Routing adalah mekanisme untuk menghubungkan URL (request) dengan controller dan method yang akan dijalankan."* Code: `Route::get('/program', [ProgramController::class, 'index']);`. Rule: *"URL tidak langsung menuju View, tetapi melalui Route dan Controller terlebih dahulu."* |
| **Slide 5** (`image5.png`) | **HTTP Method** | Mapping HTTP verbs to CRUD operations:<br>- `GET` ↔ `READ` (Mengambil / membaca data)<br>- `POST` ↔ `CREATE` (Mengirim / menambah data baru)<br>- `PUT / PATCH` ↔ `UPDATE` (Memperbarui / mengubah data)<br>- `DELETE` ↔ `DELETE` (Menghapus data) |
| **Slide 6** (`image6.png`) | **Controller + Eloquent** | Refactoring closure logic out of `routes/web.php` into controller methods (`app/Http/Controllers/...Controller.php`) while querying via Eloquent (`Model::all()`) and returning views. |
| **Slide 7** (`image7.png`) | **Controller CRUD** | Standard resource controller method contract:<br>- `index()` → `READ`<br>- `create()` → `FORM`<br>- `store()` → `CREATE`<br>- `edit()` → `FORM EDIT`<br>- `update()` → `UPDATE`<br>- `destroy()` → `DELETE` |
| **Slide 8** (`image8.png`) | **Request & Input** | Receiving user input via `Illuminate\Http\Request $request` in controller actions (`public function store(Request $request)`). Flow: `FORM → REQUEST → CONTROLLER → INPUT ($request)`. |
| **Slide 9** (`image9.png`) | **Apa Itu Validation?** | Ensuring user-submitted data satisfies application rules before database persistence. Branching flow: `USER INPUT → VALIDATION → VALID? → YES: SAVE (Simpan data ke database) / NO: ERROR (Tampilkan pesan kesalahan validasi)`. Rules introduced: `'required'`, `'string'`. |
| **Slide 10** (`image10.png`) | **Validation Rules** | Combining constraints such as `'required|max:100'`. Sequential pipeline: `USER INPUT → VALIDATION → VALID → DATABASE`. |
| **Slide 11** (`image11.png`) | **Validation + CRUD** | Full guarded write pipeline: `FORM → REQUEST → VALIDATION → CONTROLLER → MODEL → ELOQUENT → DATABASE`. Invalid branch: `VALIDATION → Jika Tidak Valid → INVALID → ERROR MESSAGE → FORM (Pengguna memperbaiki data)`. |
| **Slide 12** (`image12.png`) | **RESTful API** | Full REST API lifecycle: `CLIENT (Aplikasi frontend web/mobile) → HTTP REQUEST (GET, POST, PUT, DELETE) → REST API (Endpoint API / URL) → CONTROLLER → MODEL → DATABASE → JSON RESPONSE → CLIENT`. Side-by-side comparison of **Web Biasa** (`Controller → View → HTML → Browser`) vs **RESTful API** (`Controller → Data → JSON Response → Client`). |
| **Slide 13** (`image13.png`) | **API Response** | Returning JSON from a controller via `return response()->json(['data' => $records]);`. Pipeline: `ELOQUENT (Model::all()) → PHP OBJECT (Eloquent Collection) → JSON (response()->json([...])) → CLIENT`. |
| **Slide 14** (`image14.png`) | **HTTP Status Code** | Required semantic HTTP status codes:<br>- `200 SUCCESS`: Request succeeded and data returned.<br>- `201 CREATED`: New resource created on server.<br>- `400 BAD REQUEST`: Invalid request or malformed data.<br>- `404 NOT FOUND`: Requested resource does not exist.<br>- `422 VALIDATION ERROR`: Input failed validation rules.<br>- `500 SERVER ERROR`: Internal server error. |
| **Slide 15** (`image15.png`) | **Sprint 08 Overview** | Evolution from **Sprint 07** (`DATABASE + MODEL + ELOQUENT + CRUD`) to **Sprint 08** (`ROUTING + CONTROLLER + REQUEST + VALIDATION + REST API`). Target architecture: `Application → Controller → CRUD → Validation → REST API`. |
| **Slide 16** (`image16.png`) | **Task 01: Move CRUD Into Controller** | Implement resource controller with `index()`, `create()`, `store(Request $request)`, `edit($id)`, `update(Request $request, $id)`, `destroy($id)`. All 6 methods must work cleanly via routes. |
| **Slide 17** (`image17.png`) | **Task 02: Add Request & Validation** | Add server-side validation to Create (`store`) and Update (`update`). Test 3 cases:<br>1. **Input Valid** → `200`/`201` saved to DB.<br>2. **Input Kosong** (Empty required field) → `422` with per-field `errors` object.<br>3. **Input Terlalu Panjang** (Exceeds max length) → `422` with per-field `errors` object. |
| **Slide 18** (`image18.png`) | **Task 03: Build RESTful API** | Define RESTful API endpoints in `routes/api.php` (`Route::apiResource(...)`):<br>- `GET /api/<resource>` (List all)<br>- `POST /api/<resource>` (Create new)<br>- `GET /api/<resource>/{id}` (Get detail by ID)<br>- `PUT / PATCH /api/<resource>/{id}` (Update record)<br>- `DELETE /api/<resource>/{id}` (Delete record)<br>Test endpoints using API client (Postman / Insomnia / automated suite). |
| **Slide 19** (`image19.png`) | **Demo & API Testing** | 6 mandatory API test demonstrations:<br>`01 GET /api/...` → `200` JSON list<br>`02 POST /api/...` → `201` JSON created record<br>`03 GET /api/.../{id}` → `200` JSON single detail<br>`04 PUT /api/.../{id}` → `200` JSON updated record<br>`05 DELETE /api/.../{id}` → `200` JSON deletion message<br>`06 Validation (POST empty)` → `422` JSON `{ message, errors: {...} }` |
| **Slide 20** (`image20.png`) | **Review** | 8 review questions covering Controller role, Route role, Request payload, Validation purpose, HTML vs JSON response, HTTP methods, HTTP status codes (`200`, `201`, `404`, `422`), and end-to-end flow (`USER → ROUTE → CONTROLLER → VALIDATION → MODEL → ELOQUENT → DATABASE → RESPONSE`). |
| **Slide 21** (`image21.png`) | **Completion Checklist (Sprint 08)** | **6-Category Completion Checklist:**<br>1. **Controller:** Controller dibuat; CRUD dipindahkan ke Controller; Controller dapat menerima Request.<br>2. **Routing:** `GET`, `POST`, `PUT/PATCH`, `DELETE`.<br>3. **Validation:** `Required`, `Max length`, `Validation error`, `Data valid dapat disimpan`.<br>4. **REST API:** `GET API`, `POST API`, `GET detail`, `UPDATE API`, `DELETE API`, `JSON response`.<br>5. **HTTP:** Status code digunakan dengan tepat; Endpoint diuji; API testing berhasil.<br>6. **Git:** Commit; Push; Repository ter-update. |

---

## 3B. Week 11 Presentation Requirements Extraction (`docs/academic-reference/PEMROGRAMAN WEB -11-.pptx`)

> **Source Note:** Every slide in `PEMROGRAMAN WEB -11-.pptx` (18 slides total, visually inspected from extracted `ppt/media/image1.png`–`image18.png`) builds on Sprint 08 RESTful APIs by securing protected API endpoints with stateless **JSON Web Tokens (JWT)** under `Sprint 09`.

### A. Course Metadata & Learning Objectives (Week 11 / Pertemuan 11)
- **Header Label:** `Pertemuan 11` / `SPRINT 09 — BUILD SECURE PRESIDENTKU API`
- **Title:** `JWT Authentication with Laravel`
- **Subtitle:** *Mengamankan REST API menggunakan autentikasi berbasis token.*
- **Core Learning Outcomes:**
  1. Distinguish **Session** (server-side stateful session) vs. **Token** (stateless signed JWT for REST APIs).
  2. Verify user credentials via API (`POST /api/.../login`) against the existing database and return JSON (`access_token`, `token_type: "bearer"`, safe `user`).
  3. Issue RFC 7519 **HS256** JWT containing header + payload + HMAC signature.
  4. Protect REST API endpoints behind JWT verification middleware accepting `Authorization: Bearer <token>`.
  5. Reject missing, malformed, tampered, wrong-signature, or expired tokens with **`401 Unauthorized`** and verify flows using Postman / Insomnia and automated tests.

### B. Slide-by-Slide Concept & Technical Breakdown (Week 11 — 18 Slides)

| Slide # | Slide Title | Extracted Concepts & Technical Targets |
|---|---|---|
| **Slide 1** | **JWT Authentication with Laravel** | Title overview: `POST /api/login` -> `{"access_token", "token_type": "bearer"}` -> `Authorization: Bearer <token>` -> protected `GET /api/programs`. |
| **Slide 2** | **Week 10 -> Week 11 Progression** | Inserts `LOGIN` -> `JWT TOKEN` -> `PROTECTED API` middleware verification ahead of `CONTROLLER -> MODEL -> DATABASE -> JSON`. |
| **Slide 3** | **Apa Itu Authentication?** | Defines authentication (*"siapa kamu?"*) verifying Email + Password before granting access. |
| **Slide 4** | **Session vs Token** | Compares server-stored session state against client-held JWT tokens for stateless REST APIs. |
| **Slide 5** | **Apa Itu JWT?** | Explains three Base64URL segments: Header (`alg: HS256`, `typ: JWT`), Payload (`sub`/identity claims), Signature (`HMACSHA256`). |
| **Slide 6** | **JWT Authentication Flow** | Left flow: login -> verify DB credentials -> issue JWT. Right flow: send `Authorization: Bearer <token>` -> middleware verifies -> access resource. |
| **Slide 7** | **Login API** | `POST /api/login` (`email`, `password`) -> Controller verifies user -> returns JSON `access_token`, `token_type: "bearer"`, and safe `user` fields. |
| **Slide 8** | **JWT Response** | `LOGIN -> JWT -> JSON -> CLIENT` returning minimal token response envelope without sensitive user secrets. |
| **Slide 9** | **Protected Route** | Compares unprotected route vs. JWT middleware gate (`VALID? YES -> Controller | NO -> 401 UNAUTHORIZED`). |
| **Slide 10** | **Mengirim JWT ke API** | Client attaches HTTP header `Authorization: Bearer <token>` on requests to Laravel API. |
| **Slide 11** | **Laravel JWT Architecture** | End-to-end architecture: `CLIENT -> JWT -> ROUTE -> AUTH MIDDLEWARE -> CONTROLLER -> MODEL -> DATABASE -> JSON RESPONSE`. |
| **Slide 12** | **Sprint 09 Target** | Sprint checklist: user login, JWT creation/response, JWT middleware, protected routes, reject missing/invalid tokens, allow valid tokens. |
| **Slide 13** | **Task 01: Implement JWT Login** | Verify valid email/password (`200`), wrong password (`401`), nonexistent user (`401`), and JWT generation. |
| **Slide 14** | **Task 02: Protect API** | Apply JWT middleware so missing or invalid token returns `401 Unauthorized` while valid Bearer tokens succeed. |
| **Slide 15** | **Task 03: Test JWT Authentication** | Postman / Insomnia 5-step verification: Login -> Copy token -> Valid Bearer (`200`) -> Remove token (`401 Unauthorized`) -> Invalid token (`401 Token invalid`). |
| **Slide 16** | **Demo: Show Your JWT Authentication** | 6-panel live grading script covering valid login, Bearer access (`200`), no-token (`401 "Unauthenticated."`), and invalid token (`401 "Token is invalid."`). |
| **Slide 17** | **Review (10 Key Questions)** | Oral evaluation questions spanning session vs token, JWT internals, Bearer transport, middleware validation, and rejection behavior. |
| **Slide 18** | **Completion Checklist** | Final Sprint 09 rubric across Authentication, JWT, Middleware, API Testing, and Git repository updates. |

---

## 4. Current BiteMap Implementation Inventory (Through `236b571` & Working-Tree `W11-JWT`)

Based on direct inspection of the repository at M5.1 (`34e221b`), BiteMap operates a **hybrid dual-layer architecture** that preserves its Week 1–7 Vanilla PHP MVC + static HTML frontend while powering catalog, reservation, session-cookie authentication, and role-scoped operational management through a **Laravel 13 + MariaDB 10.11.16** backend.

### A. Frontend Pages, Navigation & Active Workflows
1. **Home Discovery (`index.php` / `index.html`):**
   - Server-rendered via `app/Controllers/HomeController.php` + `app/Views/home/index.php` and hydrated client-side from Laravel `GET /backend/api/restaurants/` via the centralized Catalog Store (`js/main.js`).
   - Features Editorial Culinary Atlas (`STOP 01` Okiru Ramen, `STOP 02` Dialoogi Signature, `STOP 03` Burger King Ijen Besar), bidirectional Leaflet 1.9.4 map pins, inspector bar, check-in actions, and Culinary Quest XP/badge HUD.
2. **Explore & Split-Screen Map (`pages/explore.php` / `pages/explore.html`):**
   - Server-rendered via `app/Controllers/ExploreController.php` + `app/Views/explore/index.php` and hydrated dynamically from `GET /backend/api/restaurants/`.
   - Supports live keyword search, category/district/open-now filters, rating/distance sorting, pagination (`Load More`), Favorites toggling, and synchronized Leaflet markers.
3. **Restaurant Detail (`pages/restaurant.php` / `pages/restaurant.html`):**
   - Server-rendered via `app/Controllers/RestaurantController.php` + `app/Views/restaurant/show.php` (including a dynamic hydration shell for Laravel-only slugs not in static `data/restaurants.php`) and reconciled client-side against `/backend/api/restaurants/`.
   - Renders hero, identity, Asia/Jakarta real-time operating hours (`Open Now` / `Closing Soon` / `Closed`, including overnight spillover), gallery modal, categorized menu, location map, and capability-gated Reservation CTA (`Reserve a Table` active link when `reservation_enabled = true`, disabled `Walk-in Only` button when `false`).
4. **Live Reservation Creation (`pages/reservation.html` — Completed in M3.3C5):**
   - Hydrates target restaurant from Catalog Store (supporting canonical slug or numeric DB ID alias), enforces client-side validation (Asia/Jakarta date, 24h time, allowed guest counts `1`–`6` and `7+`, guest name max 100, optional phone max 30, optional notes max 500), generates/reuses a logical idempotency key in `sessionStorage['bitemap_reservation_idempotency']`, and submits `POST /backend/api/reservations`.
   - On `201 Created` (or authenticated `200 OK` replay), stores `{ booking_code, access_token, ... }` in the Guest Token Wallet (`localStorage['bitemap_reservation_wallet']`, capped at 25 entries) and redirects to `reservation-ticket.html?code=<booking_code>&id=<slug>` without exposing the token in the URL.
5. **Live Reservation Ticket & Manual Recovery (`pages/reservation-ticket.html` — Completed in M3.3C5):**
   - Authenticates against `GET /backend/api/reservations/{bookingCode}` using the `X-Reservation-Token` header from the Guest Token Wallet (deduplicated to 1 initial `GET`).
   - Displays status-specific presentation (`pending`, `confirmed`, `cancelled`, `rejected`, `completed`, `no_show`), provides a **Cancel Reservation** action (`POST /backend/api/reservations/{bookingCode}/cancel`) when status is `pending`, and renders an **Access Token Required** fallback gate (`[data-detail="ticket-fallback"]`) with a manual **Find Your Reservation Ticket** form (`#ticket-lookup-form`) that synchronously clears the secret input on submit.
6. **Explorer Dashboard (`pages/dashboard.html` — Completed in M3.3C5, Hardened in M4.1 & M5.1):**
   - Synchronizes saved wallet bookings via `POST /backend/api/reservations/lookup` (deduplicated to 1 initial lookup), partitions verified records into **Upcoming Reservation** (`pending`, `confirmed`) and **Reservation History** (`cancelled`, `rejected`, `completed`, `no_show`), allows direct guest cancellation of `pending` reservations, and renders resilient `Service Unavailable` / `Rate Limited` fallback cards without losing wallet credentials when offline.
   - Displays live authenticated user state from `GET /backend/api/auth/me` (role badge, sign-out button, link to staff console for `staff`/`admin`), plus `L-01` wallet sync warning notice for expired/unmatched tokens and `L-02` past-date reservation indicator (`Past Scheduled Time — Awaiting Staff Update`) when `pending`/`confirmed` bookings exceed their scheduled Asia/Jakarta timestamp.
   - Also displays Saved Restaurants (Favorites) and Passport Badges / Quest progress.
7. **Customer & Operator Auth Pages (`pages/login.html`, `pages/register.html` — Completed in M4.1):**
   - Wired to Laravel cookie/session + CSRF endpoints (`GET /backend/api/auth/csrf`, `POST /backend/api/auth/register`, `POST /backend/api/auth/login`, `POST /backend/api/auth/logout`, `GET /backend/api/auth/me`) via `js/main.js` (`initAuth()`), clearing password fields synchronously on submission and supporting safe internal `?redirect=` navigation.
8. **Restaurant Staff / Admin Portal (`pages/admin.html` & Laravel Blade `/backend/restaurants` — Completed in M4.1 & M4.2):**
   - `pages/admin.html` is now an authenticated, role-gated (`admin` / `staff`) live operations workspace wired to `GET /backend/api/admin/reservations`, `GET /backend/api/admin/reservations/{bookingCode}`, and `PATCH /backend/api/admin/reservations/{bookingCode}/status` with live summary counters, filters (status, date, restaurant, search), **Confirm / Decline / Check In (Complete) / No-Show / Cancel** actions, and unauthenticated/customer role gates.
   - Meanwhile, the Laravel Blade console at `/backend/restaurants` (`backend/resources/views/restaurants/*.blade.php`) is protected by session authentication (`/backend/login`, `/backend/logout`) and `RestaurantPolicy` authorization (`admin`/`staff`), with subdirectory-aware frontend home/portal links powered by `config('bitemap.frontend_home_url')` (`L-03` + post-M5.1 `login.blade.php` link fix).

### B. Backend Architecture, Routes & Controllers (`D:\Development\BiteMap\backend`)
- **Framework & Runtime:** Laravel 13.42.0, PHP 8.2–8.5, MariaDB 10.11.16 (`bitemap` database; SQLite `:memory:` configured in `phpunit.xml` for isolated tests).
- **Web Routes (`backend/routes/web.php`):**
  - `GET /` → `welcome.blade.php`
  - `GET /login`, `POST /login` (`throttle:auth-login`), `POST /logout` (`auth:web`) → `App\Http\Controllers\WebAuthController` (`showLogin`, `login`, `logout`).
  - `Route::resource('restaurants', App\Http\Controllers\RestaurantController::class)` inside `middleware('auth:web')` + `RestaurantPolicy` → Authenticated 7-action Blade CRUD (`index`, `create`, `store`, `show`, `edit`, `update`, `destroy`).
- **REST API Routes (`backend/routes/api.php`):**
  - **Authentication (`prefix('auth')->middleware('api.stateful')`):** `GET /api/auth/csrf`, `POST /api/auth/register` (`throttle:auth-register`), `POST /api/auth/login` (`throttle:auth-login`), and inside `auth:web`: `POST /api/auth/logout`, `GET /api/auth/me` via `App\Http\Controllers\Api\AuthController`.
  - **Stateless JWT Authentication (`W11-JWT` — `prefix('jwt')`):** `POST /api/jwt/login` (`throttle:auth-login`, stateless) via `App\Http\Controllers\Api\JwtAuthController`, plus `middleware('auth.jwt')` (`App\Http\Middleware\AuthenticateJwt`): `GET /api/jwt/me`, and inside `['role:admin,staff', 'throttle:admin-reservations-read']`: `GET /api/jwt/admin/reservations`, `GET /api/jwt/admin/reservations/{bookingCode}` (`Api\AdminReservationController`).
  - **Restaurants (`Api\RestaurantController`):** Public stateless reads (`GET /api/restaurants`, `GET /api/restaurants/{restaurant}`) and authenticated + CSRF + `RestaurantPolicy` protected mutations (`POST /api/restaurants`, `PUT/PATCH /api/restaurants/{restaurant}`, `DELETE /api/restaurants/{restaurant}`).
  - **Guest Reservations (`Api\ReservationController`):** Stateless token + idempotency endpoints (`POST /api/reservations`, `POST /api/reservations/lookup`, `GET /api/reservations/{bookingCode}`, `POST /api/reservations/{bookingCode}/cancel`) with custom rate limiters.
  - **Admin/Staff Reservations (`prefix('admin')->middleware(['api.stateful', 'auth:web', 'role:admin,staff'])`):** `GET /api/admin/reservations`, `GET /api/admin/reservations/{bookingCode}`, `PATCH /api/admin/reservations/{bookingCode}/status` via `App\Http\Controllers\Api\AdminReservationController` + `ReservationPolicy`.

### C. Database Schema & Eloquent Relationships
1. **`users`, `password_reset_tokens`, `sessions` (`0001_01_01_000000_create_users_table.php` + `2026_11_20_000001_add_role_and_restaurant_id_to_users_table.php`):**
   - `users` stores standard auth columns plus `role` (indexed, `App\Enums\UserRole`: `admin`, `staff`, `customer`, default `'customer'`) and nullable FK `restaurant_id` → `restaurants.id` (`nullOnDelete()`), seeded deterministically by `UserSeeder` (`admin@bitemap.test`, `staff.okiru@bitemap.test`, `staff.dialoogi@bitemap.test`, `explorer@bitemap.test`).
2. **`restaurants` (`2026_11_17_000001_create_restaurants_table.php`):**
   - Columns: `id`, `slug` (unique), `atlas_stop_order` (indexed), `name`, `category` (indexed), `cuisine`, `rating` (indexed), `distance`, `description`, `location`, `latitude`, `longitude`, `phone`, `website`, `external_menu_url`, `maps_url`, `instagram_url`, `hero_image`, `reservation_enabled` (boolean), `hours` (JSON), `gallery` (JSON), `menu` (JSON), `external_links` (JSON), `timestamps`.
   - Seeded via `RestaurantSeeder` from canonical `data/restaurants.php`.
3. **`reservations` (`2026_11_17_000002_create_reservations_table.php`):**
   - Columns: `id`, `booking_code` (unique, `BM-YYMMDD-XXXXXX`), `access_token_hash` (unique SHA-256 hex), `restaurant_id` (FK → `restaurants.id`, `restrictOnDelete()`), `user_id` (nullable FK → `users.id`, `nullOnDelete()`), `guest_name`, `guest_phone`, `guest_email`, `reservation_date` (indexed), `reservation_time`, `party_size_code`, `notes`, `status` (indexed, default `'pending'`), `status_note`, `idempotency_key`, `confirmed_at`, `cancelled_at`, `cancelled_by`, `cancellation_reason`, `restaurant_name_snapshot`, `timestamps`.
   - Composite indexes: `(restaurant_id, reservation_date, status)`, unique `(restaurant_id, idempotency_key)`, `(restaurant_id, reservation_date, reservation_time, status)`.
   - Eloquent relationships & scopes: `Restaurant::reservations()` (`HasMany`), `Reservation::restaurant()` (`BelongsTo`), `Reservation::user()` (`BelongsTo`), `User::restaurant()` (`BelongsTo`), `User::reservations()` (`HasMany`), `Reservation::scopeForOperator()`, `Reservation::cancelByGuest()`, and `Reservation::applyOperatorTransition()`.

---

## 5. Academic Alignment Matrix (Weeks 9 & 10 vs. BiteMap Implementation)

| Academic Requirement | Source Slide | Existing BiteMap Implementation | Evidence | Alignment | Gap |
|---|---|---|---|---|---|
| **W9-01: Transition from Manual PHP MVC to Laravel Framework Structure** | Week 9, Slides 1, 2, 8, 9, 14 | Full Laravel 13 application organized under `backend/` (`app/Models`, `app/Http/Controllers`, `database/migrations`, `resources/views`, `routes/web.php`, `routes/api.php`, `public/index.php`) connected to MariaDB `bitemap`. | `backend/composer.json`, `backend/routes/web.php`, `backend/routes/api.php` | **FULLY ALIGNED** | None |
| **W9-02: Database Migration & Physical Table Creation (`php artisan migrate`)** | Week 9, Slides 5, 10, 13, 15 | Migrations created and executed on MariaDB 10.11.16 for `restaurants` and `reservations` (plus `users`, `cache`, `jobs`) with primary keys, typed domain columns, foreign keys, composite indexes, and `timestamps()`. | `backend/database/migrations/2026_11_17_000001_create_restaurants_table.php`, `2026_11_17_000002_create_reservations_table.php` | **FULLY ALIGNED** | None |
| **W9-03: Eloquent ORM Models with `$fillable` & Domain Relationships** | Week 9, Slides 1, 4, 6, 11, 15 | `App\Models\Restaurant` and `App\Models\Reservation` extend Eloquent `Model`, define explicit `$fillable` and `$casts`, implement `hasMany` / `belongsTo` relationship (`Restaurant` ↔ `Reservation`), and use Eloquent queries (`query()`, `create()`, `update()`, `delete()`, `findByIdentifier()`). | `backend/app/Models/Restaurant.php` (L16–L92), `backend/app/Models/Reservation.php` (L20–L85) | **FULLY ALIGNED** | None |
| **W9-04: Full Web CRUD Management Interface Backed by Database** | Week 9, Slides 7, 9, 12, 13, 15 | Laravel Blade CRUD console (`restaurants.index`, `create`, `show`, `edit`, `_form`) performs live database Create, Read, Update, and Delete on `restaurants` behind `auth:web` + `RestaurantPolicy`, and `pages/admin.html` manages live reservations. | `backend/app/Http/Controllers/RestaurantController.php`, `backend/resources/views/restaurants/*.blade.php`, `pages/admin.html` | **FULLY ALIGNED** | None |
| **W9-05: Application Displays Live Database Data Without Breaking Existing Pages** | Week 9, Slides 12, 15 (*Integration*) | Centralized Frontend Catalog Store (`js/main.js`), Reservation API client, Auth session client, and Admin Reservation client hydrate all 9 pages cleanly from Laravel + MariaDB while preserving fallback and backward compatibility. | `js/main.js`, `scratch/test_home_integration.mjs`, `test_explore_integration.mjs`, `test_detail_integration.mjs`, `test_reservation_integration.mjs`, `test_auth_integration.mjs`, `test_admin_reservation_integration.mjs`, `test_m51_hardening.mjs` | **FULLY ALIGNED** | None |
| **W10-01: Controller-Driven Request Flow (`Route → Controller → Model → Database → Response`)** | Week 10, Slides 2, 3, 4, 6, 7, 16, 21 | All CRUD, Auth, Reservation, and Admin Reservation logic resides in dedicated Controllers (`RestaurantController`, `WebAuthController`, `Api\RestaurantController`, `Api\ReservationController`, `Api\AuthController`, `Api\AdminReservationController`) rather than route closures. Resource methods `index`, `create`, `store`, `show`, `edit`, `update`, `destroy` are implemented. | `backend/routes/web.php`, `backend/routes/api.php`, `backend/app/Http/Controllers/*.php` | **FULLY ALIGNED** | None |
| **W10-02: HTTP Method Semantics (`GET`, `POST`, `PUT/PATCH`, `DELETE`)** | Week 10, Slides 5, 18, 21 | `GET` used for reads/lists/details/CSRF/auth profile, `POST` for resource creation, batch credential lookup, auth login/register/logout, and guest cancellation, `PUT/PATCH` for restaurant updates and operator status transitions (`PATCH /api/admin/reservations/{bookingCode}/status`), and `DELETE` for removals across Web (`@method('PUT')`, `@method('DELETE')`) and REST API routes. | `backend/routes/api.php` (L11–L95), `backend/routes/web.php` | **FULLY ALIGNED** | None |
| **W10-03: Request Handling & Server-Side Input Validation (`required`, `max`, custom rules, `422` errors)** | Week 10, Slides 8, 9, 10, 11, 17, 21 | Dedicated `FormRequest` classes (`RestaurantRequest`, `StoreReservationRequest`, `LookupReservationsRequest`, `CancelReservationRequest`, `RegisterRequest`, `LoginRequest`, `AdminReservationIndexRequest`, `UpdateReservationStatusRequest`) enforce rules, Asia/Jakarta timezone hours, and lead-time checks, returning structured `422` `errors` on invalid input. | `backend/app/Http/Requests/*.php` | **FULLY ALIGNED** | None |
| **W10-04: RESTful JSON API Endpoints (`Route::apiResource` & Domain Endpoints)** | Week 10, Slides 12, 13, 15, 18, 19, 21 | `Api\RestaurantController` implements `GET /api/restaurants`, `POST /api/restaurants`, `GET /api/restaurants/{restaurant}`, `PUT/PATCH /api/restaurants/{restaurant}`, and `DELETE /api/restaurants/{restaurant}` returning structured JSON (`response()->json(...)`). Additionally, `AuthController`, `ReservationController`, and `AdminReservationController` expose full REST endpoints for auth, guest bookings, and staff operations. | `backend/routes/api.php`, `backend/app/Http/Controllers/Api/*.php` | **FULLY ALIGNED** | None |
| **W10-05: Accurate HTTP Status Codes (`200`, `201`, `400`, `404`, `422`, `500`) & API Testing** | Week 10, Slides 14, 18, 19, 20, 21 | Backend returns `200 OK`, `201 Created`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `419` (CSRF mismatch), `422 Unprocessable Entity`, `429 Too Many Requests`, and `503` (simulated error). | `backend/tests/Feature/RestaurantApiTest.php`, `ReservationApiTest.php`, `AuthAndAuthorizationTest.php`, `AdminReservationApiTest.php` | **FULLY ALIGNED** | Verified in SQLite `:memory:` PHPUnit via WSL/`BypassSandbox` (`53 passed`, see Section 9.A.3). |
| **W9/W10-06: Git Commit, Push & Repository Update Checklist Item** | Week 9 Slide 15; Week 10 Slide 21 (*Git*) | Milestones `M2`, `M3.3A`–`M3.3C5`, `M4.1`, `M4.2`, and `M5.1` (`34e221b`) are committed locally on `main` (17 commits ahead of `origin/main` per local-only Git policy in `AGENTS.md`). | `git log -n 8 --oneline` (`ee2e983`..`34e221b`) | **ALIGNED (Local-Only Policy)** | Remote push intentionally withheld per user Git policy (`AGENTS.md`). |
| **Product/Course Master Roadmap Phase 07: Customer & Staff Authentication (`CRUD + Auth`)** | `BITEMAP_HANDOFF.md` (§03, §04, §14); `PROJECT_CONTEXT.md` | **Completed in M4.1 (`bcea91e`).** Cookie/session + CSRF authentication (`/backend/api/auth/*` and `/backend/login`), `UserRole` (`admin`, `staff`, `customer`), `EnsureUserHasRole`, `RestaurantPolicy`, and `ReservationPolicy` guard write/admin routes while preserving guest-first browsing and Guest Token Wallet flows. | `backend/app/Http/Controllers/Api/AuthController.php`, `WebAuthController.php`, `UserRole.php`, `EnsureUserHasRole.php`, `RestaurantPolicy.php`, `pages/login.html`, `pages/register.html` | **FULLY ALIGNED** | None |
| **Product/Course Master Roadmap: Staff/Admin Reservation Management & Status Transitions (`pending → confirmed / rejected`)** | `BITEMAP_HANDOFF.md` (§03, §10); `PROJECT_CONTEXT.md`; `ReservationStatus.php` | **Completed in M4.2 (`32497df`).** `AdminReservationController` (`GET /api/admin/reservations`, `GET /api/admin/reservations/{bookingCode}`, `PATCH /api/admin/reservations/{bookingCode}/status`) paired with `Reservation::applyOperatorTransition()` and live `pages/admin.html` UI completes `confirmed`, `rejected`, `completed`, `no_show`, and `cancelled` transitions. | `backend/app/Http/Controllers/Api/AdminReservationController.php`, `backend/app/Models/Reservation.php`, `backend/app/Policies/ReservationPolicy.php`, `pages/admin.html` | **FULLY ALIGNED** | None |
| **W11-01: Additive Stateless JWT Login API (`POST /api/jwt/login`)** | Week 11, Slides 1, 2, 4, 6, 7, 8, 13 | `JwtAuthController::login` validates `LoginRequest` (`email`, `password`), verifies credentials via `Hash::check` against Eloquent `User`, and returns JSON (`access_token`, `token_type: "bearer"`, `expires_in`, safe `user`), rejecting bad email/password uniformly (`401 INVALID_CREDENTIALS`) without touching web sessions. | `backend/app/Http/Controllers/Api/JwtAuthController.php`, `backend/routes/api.php` | **FULLY ALIGNED** | None |
| **W11-02: RFC 7519 JWT Signing & Verification via Maintained Library** | Week 11, Slides 5, 6, 12, 18 | Uses `firebase/php-jwt` (`^7.2`) in `JwtTokenService` with `HS256` and env-configured `JWT_SECRET` (`>= 32` chars; fails closed `503` if unset), issuing `iss`, `sub`, `iat`, `nbf`, `exp`, `jti` claims without embedding passwords or trusting privilege claims. | `backend/composer.json`, `backend/app/Services/JwtTokenService.php`, `backend/config/bitemap.php`, `backend/.env.example` | **FULLY ALIGNED** | Refresh/revocation blacklist omitted by design (short-lived stateless TTL per Week 11 scope). |
| **W11-03: Bearer JWT Middleware (`auth.jwt`) & Protected API Endpoints** | Week 11, Slides 1, 2, 9, 10, 11, 14, 15, 16 | `AuthenticateJwt` extracts `Authorization: Bearer <token>`, validates signature/exp/iss/sub, loads live `User` from MariaDB, binds stateless `'jwt'` request guard (prioritized ahead of throttle), protects `GET /api/jwt/me` and `GET /api/jwt/admin/reservations*`, and rejects missing/malformed/tampered/expired tokens (`401`). | `backend/app/Http/Middleware/AuthenticateJwt.php`, `backend/bootstrap/app.php`, `backend/config/auth.php`, `backend/app/Providers/AppServiceProvider.php` | **FULLY ALIGNED** | None |
| **W11-04: Preservation of M4.1 Session/CSRF, Roles & Guest Reservations** | Week 11 Additive Constraint | M4.1 session auth (`/api/auth/*`, `/api/admin/*`, Blade `/backend/restaurants`), public `/api/restaurants`, and guest `/api/reservations*` remain unchanged; `role:admin,staff` and Staff `restaurant_id` scoping apply identically over `auth.jwt` routes using live DB `User`. | `backend/tests/Feature/JwtAuthenticationTest.php`, `AuthAndAuthorizationTest.php`, `AdminReservationApiTest.php` | **FULLY ALIGNED** | None |

---

## 6. Status of Previously Identified Gaps (`G-01` – `G-04`)

All four mandatory gaps identified prior to M4.1 have been **resolved and closed through M5.1 (`34e221b`)**, plus one post-review documentation/template hygiene fix:

### Gap G-01: Uncommitted M3.3C5 Baseline → **RESOLVED (`ee2e983` .. `34e221b`)**
- M3.3C5 (`ee2e983`), M4.1 (`bcea91e`), M4.2 (`32497df`), and M5.1 (`34e221b`) are all cleanly committed on local `main` (pushed to remote only upon explicit user instruction per `AGENTS.md`).

### Gap G-02: Incomplete Reservation Lifecycle (Staff/Admin Management) → **RESOLVED (`32497df`, M4.2)**
- `AdminReservationController`, `AdminReservationIndexRequest`, `UpdateReservationStatusRequest`, `ReservationPolicy`, and `Reservation::applyOperatorTransition()` now power live reservation filtering and status transitions (`confirmed`, `rejected`, `completed`, `no_show`, `cancelled`) scoped to `admin` (all restaurants) or `staff` (`restaurant_id`-scoped).
- `pages/admin.html` is a live, role-protected operational portal instead of a static mockup.

### Gap G-03: Unimplemented Authentication & Role Authorization → **RESOLVED (`bcea91e`, M4.1)**
- `pages/login.html` and `pages/register.html` connect to real Laravel session + CSRF auth endpoints (`/backend/api/auth/*`), `WebAuthController` protects `/backend/restaurants` Blade CRUD, `RestaurantPolicy` restricts restaurant writes to `admin`/`staff`, and `pages/dashboard.html` displays authenticated user state while preserving guest-first browsing and reservation lookup.

### Gap G-04: Minor Edge-Case Hardening (`L-01`, `L-02`, `L-03`) → **RESOLVED (`34e221b`, M5.1 + Post-M5.1 `login.blade.php` Link Fix)**
- **`L-01`:** Dashboard (`js/main.js`) now displays a non-blocking `[data-dashboard="wallet-sync-notice"]` banner explaining when saved wallet tokens were not returned (expired, unknown, or unlinked), while preserving local wallet credentials.
- **`L-02`:** Dashboard reservation cards now tag `pending` / `confirmed` bookings past their scheduled Asia/Jakarta datetime (`isReservationPastScheduledTime()`) with `Past Scheduled Time — Awaiting Staff Update`.
- **`L-03`:** `config/bitemap.php` (`frontend_home_url` via `BITEMAP_FRONTEND_URL`), `docs/xampp-apache-bitemap.conf.example` (Option A VirtualHost vs. Option B `/BiteMap` + `/backend` aliases), and `backend/resources/views/layouts/app.blade.php` support subdirectory Apache mounts cleanly.
  - *Post-M5.1 Follow-Up Fix:* `backend/resources/views/auth/login.blade.php` (`Customer Portal` link) has been updated from hardcoded `url('/../pages/login.html')` to derive its URL from `config('bitemap.frontend_home_url')` when configured (matching `layouts/app.blade.php` without altering auth or role logic).

---

## 7. Development Roadmap & Milestone Completion Registry

> **Labeling Notice:** Because `BITEMAP_HANDOFF.md` (§14) lists high-level topical phases (`01 HTML/CSS` through `09 Deployment`) and the `M1`–`M5.1` milestone IDs were structured across BiteMap sprints, the diagram and tables below synchronize the completed mandatory academic scope (`Weeks 1–7`, `M2`, `M3.3A`–`M3.3C5`, `M4.1`, `M4.2`, `M5.1`) with remaining optional post-core work (`M4.3`, `M5.2`).

```mermaid
flowchart TD
    subgraph Completed["Completed & Committed Milestones (Through M5.1 Baseline 34e221b)"]
        M1["Weeks 1–7 (Sprint 01–06)<br/>HTML/CSS, JS DOM, REST API, PHP, OOP, Vanilla MVC<br/>(Commits e218fca..9936ddd)"]
        M2["M2 (Week 9–10 / Sprint 07–08)<br/>Laravel 13 + MariaDB + Restaurant Eloquent Model,<br/>Blade CRUD, Validation & REST API<br/>(Commits c7c2edd..2a034bf)"]
        M3A["M3.3A – M3.3C3<br/>Centralized Catalog Store & Live Hydration for<br/>Favorites, Home, Explore, and Restaurant Detail<br/>(Commits f3768c4..bdb6913)"]
        M3C4["M3.3C4<br/>Reservation Preview Lifecycle & UX Polish<br/>(Commit 12fe9f0)"]
        M3C5["M3.3C5<br/>Reservation Backend, MariaDB Persistence,<br/>Guest Token Wallet & Frontend API Integration<br/>(Commit ee2e983)"]
        M4_1["M4.1<br/>Cookie/Session + CSRF Auth, Roles & Policies<br/>(Commit bcea91e)"]
        M4_2["M4.2<br/>Staff/Admin Reservation Management &<br/>Live pages/admin.html (Commit 32497df)"]
        M5_1["M5.1 (CLOSED)<br/>Cross-Page Integration, L-01/L-02/L-03 Hardening &<br/>Demo Readiness (Commit 34e221b -> 236b571)"]
        W11_JWT["W11-JWT (Sprint 09)<br/>Additive Stateless JWT REST API Auth<br/>(firebase/php-jwt HS256 + auth.jwt Middleware)"]
        M1 --> M2 --> M3A --> M3C4 --> M3C5 --> M4_1 --> M4_2 --> M5_1 --> W11_JWT
    end

    subgraph Optional["Optional / Enhancement Scope (Not Implemented — Outside Mandatory Scope)"]
        OPT1["M4.3 (Optional) — Authenticated Customer Account Sync<br/>(Auto-link reservations.user_id & Server-Backed Favorites)"]
        OPT2["M5.2 (Optional) — Normalized Menu/Quest DB Tables<br/>(Migrate JSON menu/quests to relational tables)"]
        M4_1 -.-> OPT1
        M4_2 -.-> OPT2
    end
```

---

### A. Completed Milestones Inventory (Committed Through `34e221b`)

| Milestone ID | Milestone Name | Git Commit / Status | Academic Alignment |
|---|---|---|---|
| **Weeks 1–7** (`Sprint 01–06`) | Semantic HTML/CSS, Tailwind v4, JS DOM, Leaflet Atlas, Quest Engine, Procedural PHP, OOP Models, Vanilla PHP MVC | `e218fca` .. `9936ddd` (**COMPLETE & LOCKED**) | Weeks 1–7 (`PEMROGRAMAN WEB -2-` .. `-7-`) |
| **M2** (`Sprint 07–08 Foundation`) | Laravel 13 Setup, MariaDB `restaurants` Migration & Seeder, Eloquent Model, Blade CRUD, `RestaurantRequest` Validation & `Route::apiResource('restaurants')` | `c7c2edd`, `2a034bf` (**COMPLETE & COMMITTED**) | Week 9 (Sprint 07) & Week 10 (Sprint 08) for `Restaurant` entity |
| **M3.3A – M3.3C3** | Centralized Frontend Catalog Store (`js/main.js`), Favorites Hydration Safety, Live Home, Explore & Detail Integration | `f3768c4`, `4668023`, `83752a8`, `85d7da4`, `bdb6913` (**COMPLETE & COMMITTED**) | Week 9 Slide 15 (*Integration*) & Week 10 Slide 12 (*Client ↔ REST API*) |
| **M3.3C4** | Reservation Preview Lifecycle & Honest UX Copy Polish | `12fe9f0` (**COMPLETE & COMMITTED**) | Pre-backend reservation UX boundary |
| **M3.3C5** (`Step 01–04`) | Laravel Reservation Backend, MariaDB `reservations` Migration, Guest Token Wallet, Idempotency & Frontend Integration | `ee2e983` (**COMPLETE & COMMITTED**) | Week 9 (Sprint 07) & Week 10 (Sprint 08) for `Reservation` entity + Relational FK |
| **M4.1** | Customer & Staff Authentication, Roles (`UserRole`), Policies (`RestaurantPolicy`, `ReservationPolicy`), Stateful API + Web Login | `bcea91e` (**COMPLETE & COMMITTED**) | Master Roadmap Phase 07 (`CRUD + Auth`), Session/CSRF Auth & Role Access |
| **M4.2** | Staff/Admin Reservation Management (`AdminReservationController`), Status Transitions & Live `pages/admin.html` | `32497df` (**COMPLETE & COMMITTED**) | Week 9/10 Full DB-Backed State Lifecycle (`pending → confirmed / rejected / completed / no_show`) |
| **M5.1** | Cross-Page Integration, `L-01` / `L-02` / `L-03` Edge-Case Hardening, Seeders, Apache Guide & Demo Readiness | `34e221b` (+ `236b571` follow-up) (**COMPLETE, COMMITTED & CLOSED**) | Master Roadmap Phases 08 & 09 (`Integration & Deployment Readiness`) |
| **W11-JWT** (`Sprint 09`) | Additive Stateless JWT REST API Authentication (`POST /api/jwt/login`, `auth.jwt` middleware, `GET /api/jwt/me`, scoped `GET /api/jwt/admin/reservations*`) | **Implemented & Tested in Working Tree** *(Awaiting Commit Authorization)* | Week 11 (`PEMROGRAMAN WEB -11-.pptx`, Sprint 09: JWT Authentication with Laravel) |

---

### B. Delivered Mandatory Milestones Summary & Optional Post-Core Scope

#### Milestone `M4.1` — Customer & Staff Authentication and Write-Endpoint Authorization *(COMPLETE — Commit `bcea91e`)*
1. **Milestone ID & Name:** `M4.1` — Customer & Staff Authentication and Write-Endpoint Authorization
2. **Delivered Implementation:**
   - Added `role` (`admin`, `staff`, `customer`, default `customer`) and nullable `restaurant_id` FK on `users` (`2026_11_20_000001_add_role_and_restaurant_id_to_users_table.php`), plus `App\Enums\UserRole`, `UserSeeder`, and `CreateUserCommand`.
   - Implemented stateful cookie/session + CSRF authentication endpoints in `Api\AuthController` (`GET /api/auth/csrf`, `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`) and `WebAuthController` (`GET /login`, `POST /login`, `POST /logout`) for Blade CRUD.
   - Protected admin/staff restaurant writes (`RestaurantPolicy`) and admin API routes (`EnsureUserHasRole` `'role:admin,staff'`) while preserving 100% of unauthenticated guest discovery and Guest Token Wallet flows.
   - Connected `pages/login.html`, `pages/register.html`, and `pages/dashboard.html` via `js/main.js` (`initAuth()`), clearing password fields synchronously on submission.

---

#### Milestone `M4.2` — Staff/Admin Reservation Management & Lifecycle Completion *(COMPLETE — Commit `32497df`)*
1. **Milestone ID & Name:** `M4.2` — Staff/Admin Reservation Management & Lifecycle Completion
2. **Delivered Implementation:**
   - Exposed authenticated operator endpoints in `Api\AdminReservationController` (`GET /api/admin/reservations`, `GET /api/admin/reservations/{bookingCode}`, `PATCH /api/admin/reservations/{bookingCode}/status`) with `AdminReservationIndexRequest`, `UpdateReservationStatusRequest`, `ReservationPolicy`, and `Reservation::scopeForOperator()` (`admin` sees all; `staff` is scoped to assigned `restaurant_id`).
   - Wired `Reservation::applyOperatorTransition()` + `ReservationStatus` to complete `pending → confirmed | rejected | cancelled` and `confirmed → completed | no_show | cancelled` (`HTTP 409 INVALID_STATUS_TRANSITION` on invalid transitions).
   - Replaced the static prototype on `pages/admin.html` with a live, role-gated Staff/Admin operational console synced with MariaDB.

---

#### Milestone `M5.1` — Final Cross-Page QA, Edge-Case Hardening & Demo Readiness *(COMPLETE & CLOSED — Commit `34e221b`)*
1. **Milestone ID & Name:** `M5.1` — Final Cross-Page QA, Edge-Case Hardening & Demo Readiness
2. **Delivered Implementation & Closure Status:**
   - Implemented `L-01` wallet sync discrepancy notice and `L-02` Asia/Jakarta past-scheduled-time warning on `pages/dashboard.html` (`js/main.js`).
   - Implemented `L-03` configurable `config/bitemap.php` (`BITEMAP_FRONTEND_URL`) and `docs/xampp-apache-bitemap.conf.example` documenting Option A (`bitemap.test`) and Option B (`/BiteMap` + `/backend` aliases). *(Post-M5.1 review follow-up also aligned the `Customer Portal` link in `backend/resources/views/auth/login.blade.php` with `config('bitemap.frontend_home_url')`.)*
   - Added Node VM hardening suite (`scratch/test_m51_hardening.mjs`) and synchronized `README.md` and `PROJECT_CONTEXT.md`.
   - **Closure Status:** Milestone `M5.1` (`34e221b`) is **COMPLETE and remains CLOSED** (not reopened).

---

#### Milestone `W11-JWT` — Additive Stateless JWT REST API Authentication *(Week 11 / Sprint 09 — Implemented, Pending Commit Authorization)*
1. **Milestone ID & Name:** `W11-JWT` — Week 11 / Sprint 09: JWT Authentication with Laravel REST API *(distinct from closed `M5.1`, optional `M4.3`, and optional `M5.2`)*.
2. **Delivered Implementation:**
   - Added `firebase/php-jwt` (`^7.2`) in `backend/composer.json` + env config in `backend/config/bitemap.php`, `backend/.env.example`, and `backend/phpunit.xml`.
   - Added `App\Services\JwtTokenService`, `App\Exceptions\JwtAuthenticationException`, `App\Http\Middleware\AuthenticateJwt`, stateless `'jwt'` request guard in `backend/config/auth.php` + `AppServiceProvider`, priority registration in `backend/bootstrap/app.php`, and `App\Http\Controllers\Api\JwtAuthController`.
   - Exposed `POST /api/jwt/login`, `GET /api/jwt/me`, `GET /api/jwt/admin/reservations`, and `GET /api/jwt/admin/reservations/{bookingCode}` while keeping existing M4.1 session/CSRF auth, public `/api/restaurants`, guest `/api/reservations*`, and Staff/Admin RBAC untouched.
   - Added feature test suite `backend/tests/Feature/JwtAuthenticationTest.php` (`8` test methods).
3. **Remaining Limitations (By Design):**
   - No refresh-token or token revocation/blacklist table (`jti` is issued for traceability, tokens expire after configured `JWT_TTL_SECONDS`, default `3600s`), keeping scope strictly aligned with Week 11.
   - Existing interactive frontend pages (`pages/login.html`, `pages/dashboard.html`, `pages/admin.html`) retain their M4.1/M4.2 cookie-session + CSRF integration as intended.

---

#### Optional Enhancement Milestones (Outside Mandatory Scope — Not Implemented)

- **`M4.3` (Optional — Authenticated Customer Account Linking for Reservations & Favorites):**
  - **Status:** Intentionally left unimplemented outside M5.1 scope (`PROJECT_CONTEXT.md`). When desired later, link authenticated customer bookings automatically via `reservations.user_id` and `GET /api/reservations/my` while preserving the Guest Token Wallet.
- **`M5.2` (Optional — Normalized Relational Tables for Menu Categories, Menu Items & Quests):**
  - **Status:** Intentionally left unimplemented outside M5.1 scope (`PROJECT_CONTEXT.md`). Restaurant `menu` and `gallery` remain JSON columns in MariaDB and `data/quests.php` remains a canonical PHP array.

---

## 8. Architectural Status Summary & Baseline Closure

### Resolution of Original Architecture Question
> *The post-M3.3C5 roadmap evaluated whether Authentication (`M4.1`) should precede Staff/Admin Reservation Management (`M4.2`) and final hardening (`M5.1`).*

### Implemented Outcome Through M5.1 (`34e221b`)
1. **Weeks 9 & 10 Curriculum Compliance:** All core technical topics in `PEMROGRAMAN WEB -9-.pptx` and `PEMROGRAMAN WEB -10-.pptx` (Laravel structure, Migrations, Eloquent ORM with `$fillable` and relations, Blade CRUD, Controllers, HTTP method semantics, `FormRequest` `422` validation, RESTful JSON APIs, and accurate HTTP status codes) are implemented across `Restaurant`, `Reservation`, `User`, and `AdminReservation` subsystems.
2. **Completed Sequence (`M4.1` → `M4.2` → `M5.1`):**
   - `M4.1` (`bcea91e`) delivered cookie/session + CSRF auth, `UserRole`, `EnsureUserHasRole`, and policies while preserving unauthenticated guest discovery and guest reservations.
   - `M4.2` (`32497df`) completed the reservation state lifecycle for `admin`/`staff` operators and converted `pages/admin.html` into a live management UI.
   - `M5.1` (`34e221b`) resolved `L-01`–`L-03` edge cases, added Apache Option A/B configuration docs, and closed mandatory integration & demo readiness.
3. **Follow-Up Status After Academic Review:**
   - Only documentation synchronization (`this document`) and the targeted `Customer Portal` URL adjustment in `backend/resources/views/auth/login.blade.php` were applied after M5.1 (`34e221b`); **no new features were added and Milestone M5.1 remains closed.**

---

## 9. Risks, Environment Notes, and Resolved Questions

### A. Technical Risks & Environment Notes
1. **Guest-First Discovery Preservation (Mitigated in `M4.1`–`M5.1`):**
   - Public discovery (`GET /api/restaurants*`) and Guest Token Wallet reservation endpoints (`POST /api/reservations`, `GET /api/reservations/{code}`, `POST /api/reservations/lookup`, `POST /api/reservations/{code}/cancel`) remain accessible without login, while staff/admin endpoints require cookie session + CSRF + `role:admin,staff` (`EnsureUserHasRole` + policies).
2. **Dual Admin Surface Consistency (Resolved in `M4.2`–`M5.1`):**
   - Both `/backend/restaurants` (Laravel Blade CRUD) and `pages/admin.html` (Frontend Staff/Admin reservation console) are authenticated and backed by MariaDB; both Blade layout (`layouts/app.blade.php`) and `auth/login.blade.php` honor `BITEMAP_FRONTEND_URL`.
3. **Local Environment Verification Constraint (PHPUnit vs. Sandbox):**
   - Live HTTP/MariaDB runtime runs through XAMPP Apache/MariaDB on Windows, while Laravel Feature/Unit tests in `backend/tests/` use SQLite `:memory:` (`backend/phpunit.xml`).
   - When executing inside a restricted sandbox, WSL Ubuntu (`Wsl/E_ACCESSDENIED`) and PHPUnit SQLite `:memory:` are unavailable unless executed outside the sandbox (`BypassSandbox`) via WSL PHP or an environment with `pdo_sqlite` enabled. Node VM (`scratch/test_*.mjs`), Python MVC/API (`scratch/test_mvc.py`, `scratch/test_api.py`), and `php -l` checks execute in standard sandbox mode.

### B. Status of Prior Open Questions (`Q-01` – `Q-03`)
1. **`Q-01` (Week 1 & Week 8 Reference Slides):** `docs/academic-reference/` contains 9 PowerPoint files (`PEMROGRAMAN WEB -2-.pptx` through `-7-.pptx`, `-9-.pptx`, `-10-.pptx`, and `-11-.pptx`); Week 1 and Week 8 PPT files remain absent from the folder.
2. **`Q-02` (Sequencing of `M4.1` vs. `M4.2`):** **Resolved** — `M4.1` (`bcea91e`) was implemented first, followed by `M4.2` (`32497df`) and `M5.1` (`34e221b`).
3. **`Q-03` (Git Commit Baseline):** **Resolved** — `M3.3C5` through `M5.1` (`ee2e983`..`34e221b`) are committed locally on `main` per `AGENTS.md` local-only Git policy.

---

## 10. Evidence References

### A. Academic Slide References
- **Week 9 (`docs/academic-reference/week9.pptx`):**
  - **Slide 1 (`image1.png`):** Theme (*Build Data Management*), Focus (*From PHP MVC manual to Laravel framework*), 11 Core Topics, and Week 10 deferral note for deep Controller/Routing/Validation.
  - **Slide 2 (`image2.png`):** Laravel directory structure (`app/Models`, `database/migrations`, `resources/views`, `routes`, `public`).
  - **Slide 3 (`image3.png`):** Basic Laravel Routing (`routes/web.php`, `URL → ROUTE → RESPONSE`).
  - **Slide 4 (`image4.png`):** Eloquent Model class definition (`extends Model`, `protected $fillable`).
  - **Slide 5 (`image5.png`):** Database Migrations (`Schema::create`, `Blueprint $table`, `$table->id()`, `$table->timestamps()`).
  - **Slide 6 (`image6.png`):** Eloquent ORM queries (`Model::all()`, `Model::find(1)`, `Model::create([...])`).
  - **Slide 7 (`image7.png`):** CRUD operations in Laravel (`CREATE`, `READ`, `UPDATE`, `DELETE`).
  - **Slide 8 (`image8.png`):** Full data flow (`USER → LARAVEL → MODEL → ELOQUENT → DATABASE → DATA → VIEW → HTML → USER`) and Week 5→6→7→9 progression.
  - **Slide 9 (`image9.png`):** Sprint 07 goals, target pipeline, and 9-item target checklist.
  - **Slides 10–12 (`image10.png`–`image12.png`):** Sprint 07 Tasks 01 (Migration), 02 (Model), and 03 (CRUD + no hardcoded HTML rule).
  - **Slide 13 (`image13.png`, labeled *Slide 14*):** 6-step Demo rubric (`01 Database`, `02 Create`, `03 Read`, `04 Update`, `05 Delete`, `06 Code`).
  - **Slide 14 (`image14.png`, labeled *Slide 15*):** Manual PHP MVC vs. Laravel comparison & 5 reflection questions.
  - **Slide 15 (`image15.png`, labeled *Slide 16*):** Sprint 07 Completion Checklist (`Laravel`, `Database`, `Model`, `CRUD`, `Integration`, `Git`).
- **Week 10 (`docs/academic-reference/week10.pptx`):**
  - **Slides 1–2 (`image1.png`–`image2.png`):** Week 10 title & architectural transition (`Week 9 CRUD → Week 10 Application Flow with Controller`).
  - **Slides 3–4 (`image3.png`–`image4.png`):** Controller definition (`REQUEST → CONTROLLER → PROCESS → RESPONSE`) & Routing to Controller actions (`[Controller::class, 'index']`).
  - **Slide 5 (`image5.png`):** HTTP Method mapping (`GET ↔ READ`, `POST ↔ CREATE`, `PUT/PATCH ↔ UPDATE`, `DELETE ↔ DELETE`).
  - **Slides 6–7 (`image6.png`–`image7.png`):** Controller + Eloquent integration & standard resource controller actions (`index`, `create`, `store`, `edit`, `update`, `destroy`).
  - **Slides 8–11 (`image8.png`–`image11.png`):** `Request $request` input handling, `$request->validate([...])`, validation rules (`required`, `string`, `max:100`), and valid vs. invalid (`422`) branching flow.
  - **Slides 12–13 (`image12.png`–`image13.png`):** RESTful API architecture (`Web Biasa` HTML vs. `RESTful API` JSON) & `response()->json([...])`.
  - **Slide 14 (`image14.png`):** HTTP Status Codes (`200`, `201`, `400`, `404`, `422`, `500`).
  - **Slides 15–18 (`image15.png`–`image18.png`):** Sprint 08 overview and Tasks 01 (Move CRUD into Controller), 02 (Add Request & Validation), and 03 (Build RESTful API via `Route::apiResource`).
  - **Slide 19 (`image19.png`):** 6 API testing demonstration scenarios (`GET`, `POST 201`, `GET/{id} 200`, `PUT/{id} 200`, `DELETE/{id} 200`, `POST invalid 422`).
  - **Slides 20–21 (`image20.png`–`image21.png`):** 8 Review questions & Sprint 08 Completion Checklist (`Controller`, `Routing`, `Validation`, `REST API`, `HTTP`, `Git`).
- **Week 11 (`docs/academic-reference/PEMROGRAMAN WEB -11-.pptx`, 18 slides):**
  - **Slides 1–5:** Week 11 theme (*JWT Authentication with Laravel REST API*), transition from Week 10 open REST APIs to token-protected endpoints, stateless API concept (`No Server Session`), JWT motivation (*Authenticated Requests*), and 3-part JWT structure (`Header.Payload.Signature`).
  - **Slides 6–12:** Signing (`HS256` + `Secret Key`), JWT Auth Flow (`POST /api/login` → `access_token`, `token_type: "bearer"` → `Authorization: Bearer <token>`), Composer package setup, `JwtMiddleware` validation (`401 Unauthorized`), and protected route grouping (`GET /api/programs` vs. open `POST /api/login`).
  - **Slides 13–18:** Sprint 09 Tasks 01–03 (JWT integration & config, login token issuance endpoint, protected endpoint with `Bearer` verification), Postman/Insomnia testing demo (`200` with token, `401` missing/invalid token), 7 review questions, and Sprint 09 Completion Checklist (`JWT`, `Auth`, `Protected API`, `Middleware`, `Postman`, `Git`).

### B. BiteMap Codebase File References
- **Project Governance & Setup Documentation:**
  - [AGENTS.md](file:///d:/Development/BiteMap/AGENTS.md)
  - [README.md](file:///d:/Development/BiteMap/README.md)
  - [BITEMAP_HANDOFF.md](file:///d:/Development/BiteMap/BITEMAP_HANDOFF.md)
  - [PROJECT_CONTEXT.md](file:///d:/Development/BiteMap/PROJECT_CONTEXT.md)
  - [docs/curriculum_compliance_week1-7.md](file:///d:/Development/BiteMap/docs/curriculum_compliance_week1-7.md)
  - [docs/xampp-apache-bitemap.conf.example](file:///d:/Development/BiteMap/docs/xampp-apache-bitemap.conf.example)
- **Laravel Backend (`backend/`):**
  - Config, Bootstrap & Env: [backend/config/bitemap.php](file:///d:/Development/BiteMap/backend/config/bitemap.php), [backend/config/auth.php](file:///d:/Development/BiteMap/backend/config/auth.php), [backend/bootstrap/app.php](file:///d:/Development/BiteMap/backend/bootstrap/app.php), [backend/.env.example](file:///d:/Development/BiteMap/backend/.env.example), [backend/phpunit.xml](file:///d:/Development/BiteMap/backend/phpunit.xml)
  - Routes: [backend/routes/web.php](file:///d:/Development/BiteMap/backend/routes/web.php), [backend/routes/api.php](file:///d:/Development/BiteMap/backend/routes/api.php)
  - Models & Enums: [backend/app/Models/Restaurant.php](file:///d:/Development/BiteMap/backend/app/Models/Restaurant.php), [backend/app/Models/Reservation.php](file:///d:/Development/BiteMap/backend/app/Models/Reservation.php), [backend/app/Models/User.php](file:///d:/Development/BiteMap/backend/app/Models/User.php), [backend/app/Enums/ReservationStatus.php](file:///d:/Development/BiteMap/backend/app/Enums/ReservationStatus.php), [backend/app/Enums/UserRole.php](file:///d:/Development/BiteMap/backend/app/Enums/UserRole.php)
  - Services & Exceptions: [backend/app/Services/JwtTokenService.php](file:///d:/Development/BiteMap/backend/app/Services/JwtTokenService.php), [backend/app/Exceptions/JwtAuthenticationException.php](file:///d:/Development/BiteMap/backend/app/Exceptions/JwtAuthenticationException.php)
  - Controllers: [backend/app/Http/Controllers/RestaurantController.php](file:///d:/Development/BiteMap/backend/app/Http/Controllers/RestaurantController.php), [backend/app/Http/Controllers/WebAuthController.php](file:///d:/Development/BiteMap/backend/app/Http/Controllers/WebAuthController.php), [backend/app/Http/Controllers/Api/RestaurantController.php](file:///d:/Development/BiteMap/backend/app/Http/Controllers/Api/RestaurantController.php), [backend/app/Http/Controllers/Api/ReservationController.php](file:///d:/Development/BiteMap/backend/app/Http/Controllers/Api/ReservationController.php), [backend/app/Http/Controllers/Api/AuthController.php](file:///d:/Development/BiteMap/backend/app/Http/Controllers/Api/AuthController.php), [backend/app/Http/Controllers/Api/JwtAuthController.php](file:///d:/Development/BiteMap/backend/app/Http/Controllers/Api/JwtAuthController.php), [backend/app/Http/Controllers/Api/AdminReservationController.php](file:///d:/Development/BiteMap/backend/app/Http/Controllers/Api/AdminReservationController.php)
  - Middleware, Policies & Commands: [backend/app/Http/Middleware/EnsureUserHasRole.php](file:///d:/Development/BiteMap/backend/app/Http/Middleware/EnsureUserHasRole.php), [backend/app/Http/Middleware/AuthenticateJwt.php](file:///d:/Development/BiteMap/backend/app/Http/Middleware/AuthenticateJwt.php), [backend/app/Policies/RestaurantPolicy.php](file:///d:/Development/BiteMap/backend/app/Policies/RestaurantPolicy.php), [backend/app/Policies/ReservationPolicy.php](file:///d:/Development/BiteMap/backend/app/Policies/ReservationPolicy.php), [backend/app/Console/Commands/CreateUserCommand.php](file:///d:/Development/BiteMap/backend/app/Console/Commands/CreateUserCommand.php)
  - FormRequests (Validation): [backend/app/Http/Requests/RestaurantRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/RestaurantRequest.php), [backend/app/Http/Requests/StoreReservationRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/StoreReservationRequest.php), [backend/app/Http/Requests/LookupReservationsRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/LookupReservationsRequest.php), [backend/app/Http/Requests/CancelReservationRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/CancelReservationRequest.php), [backend/app/Http/Requests/RegisterRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/RegisterRequest.php), [backend/app/Http/Requests/LoginRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/LoginRequest.php), [backend/app/Http/Requests/AdminReservationIndexRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/AdminReservationIndexRequest.php), [backend/app/Http/Requests/UpdateReservationStatusRequest.php](file:///d:/Development/BiteMap/backend/app/Http/Requests/UpdateReservationStatusRequest.php)
  - Providers & Rate Limiters: [backend/app/Providers/AppServiceProvider.php](file:///d:/Development/BiteMap/backend/app/Providers/AppServiceProvider.php)
  - Migrations & Seeders: [backend/database/migrations/0001_01_01_000000_create_users_table.php](file:///d:/Development/BiteMap/backend/database/migrations/0001_01_01_000000_create_users_table.php), [backend/database/migrations/2026_11_17_000001_create_restaurants_table.php](file:///d:/Development/BiteMap/backend/database/migrations/2026_11_17_000001_create_restaurants_table.php), [backend/database/migrations/2026_11_17_000002_create_reservations_table.php](file:///d:/Development/BiteMap/backend/database/migrations/2026_11_17_000002_create_reservations_table.php), [backend/database/migrations/2026_11_20_000001_add_role_and_restaurant_id_to_users_table.php](file:///d:/Development/BiteMap/backend/database/migrations/2026_11_20_000001_add_role_and_restaurant_id_to_users_table.php), [backend/database/seeders/DatabaseSeeder.php](file:///d:/Development/BiteMap/backend/database/seeders/DatabaseSeeder.php), [backend/database/seeders/RestaurantSeeder.php](file:///d:/Development/BiteMap/backend/database/seeders/RestaurantSeeder.php), [backend/database/seeders/UserSeeder.php](file:///d:/Development/BiteMap/backend/database/seeders/UserSeeder.php)
  - Blade Views: [backend/resources/views/layouts/app.blade.php](file:///d:/Development/BiteMap/backend/resources/views/layouts/app.blade.php), [backend/resources/views/auth/login.blade.php](file:///d:/Development/BiteMap/backend/resources/views/auth/login.blade.php), [backend/resources/views/restaurants/index.blade.php](file:///d:/Development/BiteMap/backend/resources/views/restaurants/index.blade.php), [create.blade.php](file:///d:/Development/BiteMap/backend/resources/views/restaurants/create.blade.php), [edit.blade.php](file:///d:/Development/BiteMap/backend/resources/views/restaurants/edit.blade.php), [show.blade.php](file:///d:/Development/BiteMap/backend/resources/views/restaurants/show.blade.php), [_form.blade.php](file:///d:/Development/BiteMap/backend/resources/views/restaurants/_form.blade.php)
  - PHPUnit Tests: [backend/tests/Feature/RestaurantApiTest.php](file:///d:/Development/BiteMap/backend/tests/Feature/RestaurantApiTest.php), [backend/tests/Feature/RestaurantCrudTest.php](file:///d:/Development/BiteMap/backend/tests/Feature/RestaurantCrudTest.php), [backend/tests/Feature/ReservationApiTest.php](file:///d:/Development/BiteMap/backend/tests/Feature/ReservationApiTest.php), [backend/tests/Feature/AuthAndAuthorizationTest.php](file:///d:/Development/BiteMap/backend/tests/Feature/AuthAndAuthorizationTest.php), [backend/tests/Feature/AdminReservationApiTest.php](file:///d:/Development/BiteMap/backend/tests/Feature/AdminReservationApiTest.php), [backend/tests/Feature/JwtAuthenticationTest.php](file:///d:/Development/BiteMap/backend/tests/Feature/JwtAuthenticationTest.php), [backend/tests/Unit/RestaurantModelTest.php](file:///d:/Development/BiteMap/backend/tests/Unit/RestaurantModelTest.php), [backend/tests/Unit/ReservationModelTest.php](file:///d:/Development/BiteMap/backend/tests/Unit/ReservationModelTest.php)
- **Frontend & Legacy MVC Layer:**
  - Client Orchestration: [js/main.js](file:///d:/Development/BiteMap/js/main.js)
  - Pages: [index.php](file:///d:/Development/BiteMap/index.php), [pages/explore.php](file:///d:/Development/BiteMap/pages/explore.php), [pages/restaurant.php](file:///d:/Development/BiteMap/pages/restaurant.php), [pages/reservation.html](file:///d:/Development/BiteMap/pages/reservation.html), [pages/reservation-ticket.html](file:///d:/Development/BiteMap/pages/reservation-ticket.html), [pages/dashboard.html](file:///d:/Development/BiteMap/pages/dashboard.html), [pages/login.html](file:///d:/Development/BiteMap/pages/login.html), [pages/register.html](file:///d:/Development/BiteMap/pages/register.html), [pages/admin.html](file:///d:/Development/BiteMap/pages/admin.html)
  - Automated Test Suites: [scratch/test_mvc.py](file:///d:/Development/BiteMap/scratch/test_mvc.py), [scratch/test_api.py](file:///d:/Development/BiteMap/scratch/test_api.py), [scratch/test_reservation_integration.mjs](file:///d:/Development/BiteMap/scratch/test_reservation_integration.mjs), [scratch/test_catalog_store.mjs](file:///d:/Development/BiteMap/scratch/test_catalog_store.mjs), [scratch/test_explore_integration.mjs](file:///d:/Development/BiteMap/scratch/test_explore_integration.mjs), [scratch/test_home_integration.mjs](file:///d:/Development/BiteMap/scratch/test_home_integration.mjs), [scratch/test_detail_integration.mjs](file:///d:/Development/BiteMap/scratch/test_detail_integration.mjs), [scratch/test_favorites_safety.mjs](file:///d:/Development/BiteMap/scratch/test_favorites_safety.mjs), [scratch/test_quest_engine.mjs](file:///d:/Development/BiteMap/scratch/test_quest_engine.mjs), [scratch/test_acceptance_flows.mjs](file:///d:/Development/BiteMap/scratch/test_acceptance_flows.mjs), [scratch/test_auth_integration.mjs](file:///d:/Development/BiteMap/scratch/test_auth_integration.mjs), [scratch/test_admin_reservation_integration.mjs](file:///d:/Development/BiteMap/scratch/test_admin_reservation_integration.mjs), [scratch/test_m51_hardening.mjs](file:///d:/Development/BiteMap/scratch/test_m51_hardening.mjs)
