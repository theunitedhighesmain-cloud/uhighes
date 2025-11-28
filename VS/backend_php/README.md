PHP Lightweight API (SQLite) — THE UNITED HIGHES

Quick dev backend to accept JSON from the static front-end. Uses PHP built-in server and SQLite. Not for production — use Laravel or a proper framework for production readiness.

Run locally:

1. Open PowerShell in this workspace and run:

```powershell
cd C:\Users\Ikhlas\Pictures\VS\backend_php
php -S localhost:8000
```

2. The API will be available at `http://localhost:8000`.

Endpoints:
- POST /api/complaints  -> Create complaint (JSON body: name,email,phone,category,description)
- GET /api/complaints/{ticket} -> Get complaint by ticket id
- POST /api/contact -> Send contact message (name,email,subject,message)

Data store: `data.sqlite` (created automatically). Logs printed to PHP error log.

Security notes:
- This is for local dev/testing only.
- Do not expose this server to the public Internet as-is.
- Add input validation, authentication, rate-limiting and file upload sanitization before production.
