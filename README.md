# HRIS

Django + Django REST Framework + PostgreSQL backend, React (Vite) frontend.

## Modules

- **Account** — login (JWT), roles (`SYSTEM_ADMIN` / `EMPLOYEE`)
- **HR Management** — employee master data
- **Attendance** — check-in/out records, computed work hours

## Running locally

### Backend

```powershell
cd backend
..\venv\Scripts\python.exe manage.py runserver
```

API at `http://localhost:8000/api/`, admin at `http://localhost:8000/admin/`.

### Frontend

```powershell
cd frontend
npm run dev
```

App at `http://localhost:5173`.

### Default login

- Username: `admin`
- Password: (see project notes — rotate after first login)
