# Frontend ↔ Backend connection

## How they connect
- Frontend (Vite): `http://localhost:5173`
- Backend (Django): `http://127.0.0.1:8000`
- Frontend `VITE_API_URL=/api` → Vite proxies `/api/*` to Django

## Run both (two terminals)

```bash
# Terminal 1 — backend
cd backend
venv\Scripts\activate
python manage.py runserver

# Terminal 2 — frontend
cd front-end
npm run dev
```

Open: http://localhost:5173/login

## Demo accounts for all roles
| Role | Username | Password | Default Dashboard |
|---|---|---|---|
| **Admin** | `admin` | `admin123` | `/admin` |
| **Doctor** | `dr_kumar` | `doctor123` | `/doctor` |
| **Doctor** | `dr_meena` | `doctor123` | `/doctor` |
| **Patient** | `mano` | `mano123` | `/patient` |
| **Patient** | `priya` | `patient123` | `/patient` |
| **Receptionist** | `reception_staff` | `reception123` | `/reception` |
| **Pharmacist** | `pharmacy_staff` | `pharmacy123` | `/pharmacy` |
| **Lab Technician** | `lab_tech` | `labtech123` | `/laboratory` |
| **Billing Staff** | `billing_staff` | `billing123` | `/billing` |

API docs: http://127.0.0.1:8000/api/docs/
ReDoc: http://127.0.0.1:8000/api/redoc/
Django Admin: http://127.0.0.1:8000/admin/

