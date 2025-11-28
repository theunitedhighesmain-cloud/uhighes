Laravel Integration Kit — THE UNITED HIGHES

This folder contains files and instructions to bootstrap a Laravel backend for the support portal. Because Composer/Artisan are required, this kit provides ready-to-copy files and exact commands to create a full Laravel application and integrate the complaint system quickly.

Recommended stack
- Laravel 11+ (or latest LTS)
- PHP 8.1+
- SQLite for local dev (Postgres for production)

Quick steps (PowerShell)
1) Install Laravel project (using Composer):

```powershell
cd 'C:\Users\Ikhlas\Pictures\VS'
composer create-project laravel/laravel backend_laravel_app
cd backend_laravel_app
```

2) Configure SQLite (quick local DB)

```powershell
copy ..\backend_laravel\.env.example .env
php -r "file_put_contents('.env', str_replace('DB_CONNECTION=mysql','DB_CONNECTION=sqlite',file_get_contents('.env')));"
# Ensure database path in .env: DB_DATABASE="/full/path/to/backend_laravel_app/database/database.sqlite"
New-Item -Path database -Name database.sqlite -ItemType File

php artisan key:generate
```

3) Copy kit files into your Laravel project
- Copy files from `backend_laravel/laravel_files/` into the matching paths of your Laravel project.

4) Install dependencies and run migrations

```powershell
composer install
npm install && npm run dev
php artisan migrate
php artisan serve --host=0.0.0.0 --port=8000
# API available at http://localhost:8000/api/...
```

What's included in this kit
- Controller: `ComplaintController.php` (create/list/show/update)
- Model: `Complaint.php`
- Migration: `create_complaints_table` (ticket, fields, status)
- Routes: `routes/api.php` and small web routes for Blade views
- Blade views: `file-complaint.blade.php`, `complaint-status.blade.php`, and `layout.blade.php`

Security & production notes
- Add authentication (Laravel Sanctum or JWT) for protected routes.
- Validate and sanitize all input (requests in Controller use `validate()` already).
- Use signed URL or S3 for attachments.
- Add logging & audit trails (Laravel's logging with Monolog/Winston equivalent).

If you want, I can run through the exact `copy`/`move` commands you need to integrate these files into your Laravel project.
