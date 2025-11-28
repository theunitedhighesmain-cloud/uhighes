# THE UNITED HIGHES (PVT) LTD — Customer Complaint & Support Portal

This is a static portal scaffold for THE UNITED HIGHES (PVT) LTD. It provides multi-page HTML, CSS and client-side JS for filing complaints, tracking tickets, reading legal policies, and placeholders for live support.

Quick start (serve locally):

1) Install Node dependencies for the backend and start the server (PowerShell):

```powershell
cd 'C:\Users\Ikhlas\Pictures\VS\backend'
npm install
npm start
# Backend listens on http://localhost:3000 and serves the static frontend from the parent folder
```

2) Open the site in your browser:

```powershell
start http://localhost:3000
```

Notes:
- The backend (Express) serves the static front-end files from the project root so you do not need a separate static server.
- API endpoints available: `POST /api/complaints`, `GET /api/complaints/:ticket`, `GET /api/complaints`, `POST /api/feedback`, `POST /api/callback`, `POST /api/complaints/:ticket/status` (status update — add auth in production).

Files currently in this folder:

- `index.html`, `file-complaint.html`, `complaint-status.html`, plus `css/`, `js/`, `assets/`, and `backend/` containing the Node server and DB.

If you'd like, I can:

- Add an admin interface to update ticket statuses directly from a browser.
- Add email notifications, authenticated admin, or file upload support (with virus scanning guidance).
- Add automated tests and a production deployment manifest.

