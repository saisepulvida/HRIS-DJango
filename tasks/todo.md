# Task: HRIS Restart — React + DRF + PostgreSQL

## Decisions locked in
- Auth: JWT (djangorestframework-simplejwt), tokens in localStorage, Axios interceptor handles refresh
- Roles: `account.User.role` = `SYSTEM_ADMIN` / `EMPLOYEE` (plain field, no permission tables)
- Employee module renamed to **HR Management** everywhere: `apps/hr_management`, `modules/hr-management`, `/api/hr-management/`, sidebar label "HR Management" (the `Employee` model name itself is unchanged — still an employee record)
- `Employee.user` is nullable — HR can create a master record before a login account exists
- `Department` stays a small separate model (name/code)
- Attendance: `time_in`/`time_out` are `DateTimeField` (full timestamps, not just time-of-day). `work_hours` is a **stored** column computed on save from `time_out - time_in`; `late_minutes`/`undertime_minutes` are stored placeholders (`0`) until a future Shift model exists — all calculation logic isolated in one `attendance/services.py` function
- OT/TKA: not built now. When needed, add as new sibling apps (`apps/overtime`, `apps/tka`) FK'ing into `Attendance`/`Employee`, mounted under the same `/api/attendance/...` prefix. No changes to `apps/attendance` required then.
- Check-in/out: **Admin-only** for now. Employees are view-only on their own attendance (matches literal Access Rights spec)
- Employee permissions: SYSTEM_ADMIN full CRUD; EMPLOYEE can view (not edit) only their own Employee record and only their own Attendance records
- Frontend: Vite + React (`.jsx`, plain JS not TS), Tailwind CSS v4 (Vite plugin), React Router v6, one `ProtectedRoute`
- DB: dropped & recreated `hris_db` fresh

## Plan

### Cleanup
- [x] Remove old `accounts/`, `employees/`, `attendance/`, `core/` apps, root `templates/`, root `manage.py`/`config/`
- [x] Drop and recreate `hris_db`

### Backend (`backend/`)
- [x] Scaffold `backend/manage.py`, `backend/config/` (settings, urls, wsgi, asgi)
- [x] Create `apps/account`, `apps/hr_management`, `apps/attendance` (proper `apps/__init__.py`, dotted-path INSTALLED_APPS)
- [x] `account`: custom `User` (role field), JWT login/refresh/me views, `permissions.py` (`IsSystemAdministrator`, `IsAdminOrReadOnly`)
- [x] `hr_management`: `Department`, `Employee` models; serializers; `EmployeeViewSet` with role-scoped queryset + permissions
- [x] `attendance`: `Attendance` model; `services.py` (`calculate_attendance`); serializer; `AttendanceViewSet` (admin CRUD, employee read-only-own)
- [x] Wire `config/urls.py`: `/api/account/`, `/api/hr-management/`, `/api/attendance/`
- [x] `settings.py`: DRF + SimpleJWT config, CORS for `http://localhost:5173`, Postgres via `.env`
- [x] `requirements.txt`, `backend/.env`
- [x] Migrate, create a System Administrator superuser (`admin`)
- [x] Register Django admin for all 4 models
- [x] Verify via curl: login returns tokens+role, `/me`, Employee CRUD + role scoping, Attendance CRUD + role scoping

### Frontend (`frontend/`)
- [x] Installed Node.js LTS (wasn't present on this machine) via winget
- [x] Scaffold Vite React (JS), install `react-router-dom`, `axios`, Tailwind v4
- [x] `services/api.js` — Axios instance + auth interceptors (401 → refresh → retry)
- [x] `auth/` — `AuthContext`, `LoginPage`, `ProtectedRoute`
- [x] `layouts/MainLayout.jsx` — sidebar (Attendance, HR Management) + navbar
- [x] `modules/hr-management/` — list/detail/form pages
- [x] `modules/attendance/` — list page (admin: create/edit; employee: read-only own) + form page
- [x] `routes/AppRoutes.jsx`, `App.jsx` — login redirects to `/attendance`
- [x] Verify: `npm run build` succeeds; full E2E browser test (Playwright, both servers live) covering login → HR Management create → Attendance create → role scoping → logout, for both SYSTEM_ADMIN and EMPLOYEE roles

## Review

**Bugs found and fixed during E2E verification (real app bugs, not test issues):**
1. `EmployeeFormPage.jsx` sent empty date fields (`date_of_birth`, `date_hired`) as `""` instead of `null` — DRF's `DateField` rejects empty string on a nullable field with a 400. Fixed by coalescing empty strings to `null` before submit, same pattern already used for `department`.

**Verified end-to-end (Playwright driving both live dev servers):**
- Admin: login → redirected to `/attendance` → sidebar shows Attendance + HR Management → created Employee "Maria Santos" (EMP-1001) → created an Attendance record (09:10–17:30) → table correctly showed `work_hours=8.33`, `late_minutes=0`, `undertime_minutes=0` → logout → session cleared
- Employee (linked to EMP-1001): login → sees only her own Attendance row, no "Add Record" button, no Employee-name column → HR Management shows only her own record, no "Add Employee" button → direct navigation to `/hr-management/new` redirects her back → logout works
- No console errors during any of the above
- Cleaned up all test data after; kept only the `admin` superuser

**Environment note:** Node.js was not installed on this machine — installed Node.js LTS via `winget` (required an interactive UAC approval).

**Not built yet (future work, by design — not over-engineered in this pass):**
- Shift model + real Late/Undertime calculation (currently hardcoded to 0)
- OT and TKA submodules
- Employee self-service check-in/out (currently admin-only)
- Linking an existing `Employee` record to a `User` login account from the UI (currently Django admin only)
- Password reset / forgot-password flow
