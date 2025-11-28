# THE UNITED HIGHES — Backend (Prisma + SQLite) Boilerplate

Quick start (local development):

1. Install dependencies

```powershell
cd backend_prisma
npm install
```

2. Initialize Prisma and apply migrations

```powershell
npx prisma generate
npx prisma migrate dev --name init
```

3. Start server

```powershell
npm start
# server running on http://localhost:4000
```

Notes:
- This is a starter template: implement authentication, RBAC, input validation and secure file uploads before production.
- Use `@prisma/client` queries in services/controllers. Keep controllers thin and delegate business logic to service layer.

VS Code tips
- Install Prisma extension for schema editing and migrations.
- Install ESLint and Prettier for consistent formatting.
