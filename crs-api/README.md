# CRS API (PHP + MySQL)

REST API for the Child Right System. Drop this folder into XAMPP.

## Install (XAMPP)

1. Copy the **entire `crs-api/` folder** into `C:\xampp\htdocs\` so the path is `C:\xampp\htdocs\crs-api\`.
2. Start **Apache** and **MySQL** from the XAMPP control panel.
3. Open <http://localhost/phpmyadmin>, click **Import**, and import `crs-api/schema.sql`. This creates the `crs_db` database, all tables, seeds locations, and seeds the admin user.
4. Sanity check: open <http://localhost/crs-api/> — you should see `{"ok":true,"service":"crs-api"}`.
5. Make sure **`mod_rewrite`** is enabled (it is by default in XAMPP). The included `.htaccess` rewrites all paths to `index.php`.

### Default admin
- username: `admin`
- password: `admin123`

Change this immediately after first login (or update the row in `phpMyAdmin`).

### DB credentials
Edit `config/db.php` if your MySQL has a different user/password.

## Endpoints

All JSON. Authenticated routes require header `Authorization: Bearer <token>` returned by `/auth/login`.

| Method | Path                       | Who          | Purpose                              |
| ------ | -------------------------- | ------------ | ------------------------------------ |
| GET    | `/`                        | public       | health check                         |
| GET    | `/locations`               | public       | provinces / districts / sectors / cells |
| POST   | `/auth/register`           | public       | create IZU or SIZU account (pending) |
| POST   | `/auth/login`              | public       | returns `{ token, user }`            |
| GET    | `/auth/me`                 | any user     | current user                         |
| GET    | `/users`                   | admin / sizu | list users (sizu sees own sector)    |
| PATCH  | `/users/{id}/status`       | admin / sizu | `{ "status": "active\|inactive\|pending" }` |
| DELETE | `/users/{id}`              | admin        | delete user                          |
| GET    | `/children`                | any user     | scoped list                          |
| POST   | `/children`                | any user     | create                               |
| DELETE | `/children/{id}`           | admin / sizu | delete                               |
| GET/POST/DELETE | `/suspects[...]`  | any / admin+sizu for delete | same pattern   |
| GET    | `/cases`                   | any user     | scoped list                          |
| GET    | `/cases/{id}`              | any user     | one case                             |
| POST   | `/cases`                   | any user     | create case                          |
| PATCH  | `/cases/{id}/status`       | admin / sizu | change status                        |
| DELETE | `/cases/{id}`              | admin / sizu | delete                               |
| GET/POST/GET id/DELETE | `/reports[...]` | any / admin+sizu for delete | reports |
| GET    | `/stats`                   | any user     | dashboard counts, by category, by month |

### Role scoping
- **admin** sees everything.
- **sizu** sees rows where `sector_id = own sector`.
- **izu** sees rows where `cell_id = own cell`.

Enforced server-side in every list/detail query — clients cannot bypass it.

## CORS
Open to `*` so the React dev server (any port) can call it during development. Tighten the `Access-Control-Allow-Origin` header in `config/cors.php` before going to production.
