# BiteMap — Permanent Agent & Developer Instructions

> **Purpose:** This document defines the permanent operating principles, architectural rules, coding standards, and safety guidelines for all AI agents and developers working on the **BiteMap** codebase. Read and follow these instructions on every task.

---

## 1. Project Identity & Design Direction

- **Product Definition:** BiteMap is a **map-first culinary discovery web application** focused on discovering restaurants in **Malang, East Java** (currently centered on the Klojen quadrant: Jl. Bandung and Jl. Besar Ijen corridors).
- **Core Product Journey:** Discover → Explore → Inspect / Check In → Reserve.
- **Design Direction (Locked):** **Warm Editorial / Modern Discovery / Editorial Culinary Atlas**.
  - **Typography:** `Poppins` (Google Fonts: 400, 500, 600, 700) with `sans-serif` fallback.
  - **Locked Color Palette:**
    - **Cream (`#F7F3EA`):** Primary background, warm paper texture, light card surfaces.
    - **Dark / Charcoal (`#24211D`):** Primary text, dark Atlas board surfaces, high-contrast elements.
    - **Terracotta (`#C85C3A`):** Primary brand accent, call-to-action buttons, map pins, quest progress.
    - **Olive / Green (`#6F8064`):** Secondary accent, "Open Now" status indicators, badge unlock state.
    - **White (`#FFFFFF`):** High-contrast card surfaces.
- **Explicit Non-Goals (What BiteMap is NOT):**
  - **NOT** a food delivery application (no checkout, cart, or delivery driver logistics).
  - **NOT** an e-commerce food marketplace.
  - **NOT** a generic Google Maps clone (the map is a discovery layer, not the entire product).
  - Do **NOT** redesign the UI into SaaS dashboards, neon cyberpunk, glassmorphism, or generic frameworks.

---

## 2. Architecture & Technology Stack

- **Stack:** **Vanilla PHP MVC** (PHP 8.2+; tested with PHP 8.4) with Tailwind CSS v4 and Leaflet.js / OpenStreetMap.
- **Strict MVC Separation of Concerns:**
  - **Models (`app/Models/`):** Pure PHP OOP domain models (encapsulation, getters/setters, domain logic). Models and `includes/functions.php` **MUST contain strictly ZERO HTML presentation markup** or echo statements.
  - **Controllers (`app/Controllers/`):** Responsible for request handling, input sanitization, query filtering, and view binding.
  - **Views (`app/Views/`):** Responsible for HTML presentation, shared layouts (`layouts/`), partial components (`partials/`), and page templates.
- **Data Layer:**
  - Data currently resides in canonical PHP array files: `data/restaurants.php` and `data/quests.php`.
  - **Do NOT** introduce database migrations (MySQL, SQLite, etc.) or ORM tools without explicit user approval.
- **Styling (Tailwind CSS v4):**
  - Configured in `src/input.css` using `@theme` tokens and cascade layers (`@layer theme, base, legacy, components, utilities`).
  - Compiled to `src/output.css` via `@tailwindcss/cli`.
  - **Never** add global `html, body { overflow-x: hidden; }` rules.
  - On Windows PowerShell, compile using `npm.cmd run build:css` (or `npm.cmd run watch:css`).
- **Interactive Mapping:**
  - Powered by Leaflet 1.9.4 and OpenStreetMap raster tiles loaded via unpkg CDN without paid API keys.
  - Contained elements holding Leaflet maps must always include `overflow-hidden` to clip Leaflet's internal proxy transforms.
- **Prohibited Replacements:**
  - Do **NOT** replace Vanilla PHP with Laravel, Symfony, CodeIgniter, or WordPress.
  - Do **NOT** replace the frontend with React, Vue, Angular, or Next.js.

---

## 3. Development & Engineering Rules

1. **Inspect Before Modifying:** Always inspect existing code and related files before proposing or writing modifications.
2. **Minimal & Targeted Changes:** Avoid gratuitous refactoring, reformatting unrelated files, or introducing unnecessary dependencies.
3. **Preserve Existing Behavior & Layouts:**
   - Maintain fluid mobile responsiveness from 360×800 to 1366×768 viewports without horizontal overflow.
   - Maintain bidirectional Leaflet map marker and card selection synchronization.
   - Maintain the deterministic, idempotent XP gamification engine and passport badge unlock rules.
4. **Factual Data Honesty:**
   - Never fabricate, alter, or hallucinate restaurant information, operating hours, menus, or addresses.
   - Canonical addresses are factual:
     - Okiru Ramen: **Jl. Bandung No. 5, Penanggungan, Kec. Klojen, Kota Malang 65113** (never revert to Soekarno Hatta).
     - Dialoogi Signature: **Jl. Bandung No. 40, Penanggungan, Kec. Klojen, Kota Malang 65113**.
     - Burger King Ijen Besar: **Jl. Besar Ijen No. 84, Klojen, Kota Malang 65112**.
5. **Security & Input Hygiene:**
   - Always escape dynamic output in PHP views using `e()` (`htmlspecialchars(..., ENT_QUOTES, 'UTF-8')`).
   - Validate and sanitize all query parameters in controllers.
   - Clear password inputs immediately on form submission in client scripts.

---

## 4. Testing & Verification Rules

1. **PHP Syntax Validation:** Run `php -l` on every `.php` file created or modified before concluding any task.
2. **Automated Suite Execution:**
   - Run relevant test scripts in `scratch/` (e.g. `test_mvc.py`, `test_api.py`, `test_quest_engine.mjs`) when modifying controllers, models, APIs, or quest logic.
   - When authorized, normalize hardcoded absolute paths in test scripts to project-relative paths.
3. **Truth in Reporting:**
   - Never report a test as "passed" or "verified" unless the command was actually executed and succeeded with exit code 0.
   - Clearly distinguish between production features and simulated/mockup flows (e.g. table reservations and auth previews).

---

## 5. Git Safety & Version Control

- **Never Discard Changes:** Never run `git checkout -- .`, `git reset --hard`, or any command that discards local uncommitted work.
- **No Unapproved Commits or Pushes:** Do **NOT** run `git commit` or `git push` unless explicitly instructed by the user. Commits are intentionally maintained locally.
- **Preserve Git History:** Maintain the clean `main` branch state and do not rewrite past commit history (`rebase -i`, `reset`, `clean -fd`).

---

## 6. Standard Task Workflow

For every requested task, follow this 5-step process:

1. **Inspect:** Read and examine the relevant source files and documentation.
2. **Explain:** Briefly explain the planned change and why it fits within project rules.
3. **Implement:** Execute only the approved scope with targeted, clean modifications.
4. **Verify:** Run appropriate verification commands (PHP linting, CSS build, regression tests).
5. **Report:** Provide a concise summary of modified files, verification results, and any outstanding items.
