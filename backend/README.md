# Hospital Management System — Backend (Django + DRF)

## Stack
- Django 5 + Django REST Framework
- JWT auth (`djangorestframework-simplejwt`)
- SQLite by default (zero setup) — switch to PostgreSQL with one env var
- Swagger docs via `drf-yasg`

## Apps / Modules
`accounts`, `doctors`, `patients`, `appointments`, `reception`, `pharmacy`,
`laboratory`, `billing`, `ai`, `reports`, `dashboard` — matches the module
list in the task brief exactly.

## Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install -r requirements.txt

cp .env.example .env            # then edit values as needed

python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser

python manage.py runserver
```

The API will be live at `http://127.0.0.1:8000/`.

- Swagger UI: `http://127.0.0.1:8000/api/docs/`
- ReDoc: `http://127.0.0.1:8000/api/redoc/`
- Django admin: `http://127.0.0.1:8000/admin/`

## Switching to PostgreSQL

In `.env`, set:
```
USE_POSTGRES=True
DB_NAME=hospital_db
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432
```
Create the database first: `createdb hospital_db`, then run migrations again.

## Authentication flow

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/register/` | POST | Create a user with a `role` (admin/doctor/patient/receptionist/pharmacist/lab_technician/billing_staff) |
| `/api/auth/login/` | POST | Returns `access` + `refresh` JWT tokens + user profile |
| `/api/auth/refresh/` | POST | Refresh the access token |
| `/api/auth/me/` | GET/PATCH | Current user's profile |
| `/api/auth/users/` | GET | Admin-only user list |

Send `Authorization: Bearer <access_token>` on all other requests.

## Module endpoints (all under `/api/`)

- `doctors/` — CRUD doctors + `doctors/departments/`
- `patients/` — CRUD patients + `patients/medical-history/`
- `appointments/` — CRUD appointments + `appointments/prescriptions/`
- `reception/visitor-logs/` — front-desk check-in log
- `pharmacy/` — medicine inventory + `pharmacy/orders/`
- `laboratory/tests/` and `laboratory/reports/`
- `billing/` — invoices + `billing/payments/`
- `ai/symptom-check/` (POST) and `ai/symptom-check/history/` (GET)
- `reports/appointments/`, `reports/revenue/`, `reports/pharmacy/`, `reports/laboratory/`
- `dashboard/admin/`, `dashboard/doctor/`, `dashboard/patient/`

All list endpoints support pagination, search (`?search=`) and filtering
(`?status=pending` etc. — see each `filterset_fields`).

## Role-based access control

Custom permission classes live in `apps/accounts/permissions.py`
(`IsAdmin`, `IsDoctor`, `IsPatient`, `IsReceptionist`, `IsPharmacist`,
`IsLabTechnician`, `IsBillingStaff`, `HasAnyRole`). Most viewsets already
scope querysets to the logged-in user's role (e.g. a patient only sees
their own appointments/invoices/lab reports).

## Wiring up the AI Symptom Assistant

`apps/ai/services.py` has ready-to-uncomment client code for both Groq and
OpenAI. Steps:
1. `pip install groq` (or `pip install openai`)
2. Set `AI_PROVIDER` + the matching API key in `.env`
3. Uncomment the relevant block in `services.py`

## Wiring up the payment gateway

`apps/billing/views.py` -> `PaymentViewSet.perform_create` is where you'd
create/verify a charge with Razorpay/Stripe/etc. using `PAYMENT_KEY_ID` /
`PAYMENT_KEY_SECRET` from settings, then store the returned
`gateway_transaction_id` on the `Payment` record.

## Postman / Swagger

A Postman collection isn't auto-generated here — the quickest path is:
open `/api/docs/` (Swagger), then Postman's "Import > Link" pointing at
`http://127.0.0.1:8000/api/docs/?format=openapi`.
