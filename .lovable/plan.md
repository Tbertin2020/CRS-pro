
## Goal

Rebuild the Child Rights System (CRS) described in your final-year project book:
- React frontend in this Lovable project (TanStack Start + TS — modern equivalent of the book's React/Material UI).
- PHP + MySQL REST API in a single folder you can drop into `xampp/htdocs/`.

## Scope from the book

Three roles:
- **IZU (cell)** — submit cases/reports, view own cell's cases, reports, children, suspects, stats; print reports; logout.
- **SIZU (sector)** — everything IZU does + validate/approve cell IZU accounts, view sector-wide lists & stats.
- **Admin** — register/approve/deactivate/delete accounts, view all IZUs, view global stats, view/print reports.

Core entities: User (IZU), Case, Report, Child, Suspect, Location (Province → District → Sector → Cell).

## Deliverables

### 1. `crs-api/` folder (PHP, drop into `htdocs/`)

```
crs-api/
  config/db.php                 # PDO MySQL connection (db: crs_db)
  config/cors.php               # CORS + JSON headers
  lib/auth.php                  # JWT-ish token (HMAC) issue + verify
  lib/response.php              # json() helper
  schema.sql                    # full CREATE TABLE + seed admin + locations
  index.php                     # front controller, routes /api/*
  routes/
    auth.php                    # POST /login, POST /register, POST /logout
    users.php                   # CRUD IZU, approve, deactivate
    cases.php                   # CRUD cases (scoped by role)
    reports.php                 # CRUD reports
    children.php                # CRUD children
    suspects.php                # CRUD suspects
    stats.php                   # GET /stats (counts per scope)
  .htaccess                     # rewrite to index.php
  README.md                     # XAMPP setup steps
```

Database tables: `locations`, `users` (with role enum: admin/sizu/izu, status enum: pending/active/inactive, sector_id, cell_id), `children`, `suspects`, `cases`, `reports`. Foreign keys + indexes. RBAC enforced server-side: IZU sees only own cell; SIZU sees own sector; admin sees all.

Seeded admin: `admin / admin123` (you change after first login).

### 2. React frontend in this project

Routes (TanStack file routes under `src/routes/`):
- `/` — public landing describing the system
- `/login`, `/register`
- `/_authenticated/dashboard` — stats cards scoped to role
- `/_authenticated/cases` (+ `new`, `$id`)
- `/_authenticated/reports` (+ `new`, `$id`, print view)
- `/_authenticated/children`
- `/_authenticated/suspects`
- `/_authenticated/izus` — SIZU/admin only (approve/deactivate)
- `/_authenticated/profile`

Auth: token stored in `localStorage`, attached via `Authorization: Bearer …` by a fetch wrapper. API base URL configurable via `VITE_API_BASE_URL` (default `http://localhost/crs-api`).

Design: clean institutional look (deep blue + white, sans-serif), shadcn components, semantic tokens in `src/styles.css`. No purple/AI gradients.

## What I'm NOT doing unless you ask

- No Lovable Cloud / Supabase (you want PHP/MySQL).
- No file uploads (book doesn't show them on the screenshots I could read).
- No email/SMS notifications.
- No real JWT library — small HMAC token good enough for localhost.

## Open questions (answer or I'll default)

1. **Locations**: seed full Rwanda admin units (30 districts × sectors × cells) or just a few sample sectors/cells so you can test? Default = a small seeded set you can extend.
2. **Languages**: English only? Default = English.
3. **Look & feel**: deep navy + white, modern flat (matches a government tool). OK?

Reply "go" to build with the defaults, or adjust any of the above.
