# 🏥 Hospital Management System

A comprehensive, enterprise-ready full-stack Hospital Management System built with **Django REST Framework (Backend)** and **React + Vite (Frontend)**.

---

## 🌟 Key Features

- **Role-Based Access Control (RBAC)**: Dedicated dashboards & workflows for:
  - 👑 **Admin**: Analytics, department metrics, system management
  - 👨‍⚕️ **Doctor**: Appointment schedules, patient records, digital prescriptions
  - 🧑‍🤝‍🧑 **Patient**: Booking appointments, health history, lab reports, invoice payments
  - 🏢 **Receptionist**: Visitor logs, patient registration & check-ins
  - 💊 **Pharmacist**: Medicine inventory, stock alerts, prescription dispensing
  - 🔬 **Lab Technician**: Test catalog, sample processing, digital test reports
  - 💳 **Billing Staff**: Invoice generation, payment tracking, financial reporting
- 🤖 **AI Symptom Assistant**: Integrated AI triaging for preliminary symptom assessments.
- 🔐 **Secure JWT Authentication**: Access & Refresh token rotation.
- ⚡ **Modern Responsive UI**: Built with React 19, Vite, and custom responsive CSS.
- 📄 **API Documentation**: Interactive Swagger (`/api/docs/`) and ReDoc (`/api/redoc/`).

---

## 🛠️ Tech Stack

### Frontend:
- **Framework**: React 19, Vite
- **Routing**: React Router v7
- **HTTP Client**: Axios with auto JWT token refresh interceptors
- **Styling**: Modern Vanilla CSS design system

### Backend:
- **Framework**: Django 5 + Django REST Framework
- **Authentication**: `djangorestframework-simplejwt`
- **Database**: PostgreSQL (Production) / SQLite (Local development)
- **Static & Media**: WhiteNoise & Pillow
- **WSGI Server**: Gunicorn

---

## 🚀 Quick Start (Local Development)

### 1. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate     # On Windows (On macOS/Linux: source venv/bin/activate)
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_hospital_data
python manage.py runserver
```
API will run at `http://127.0.0.1:8000/`.

### 2. Frontend Setup
```bash
cd front-end
npm install
npm run dev
```
Frontend will run at `http://localhost:5173/login`.

---

## 🌐 Deployment Instructions

For complete step-by-step instructions on deploying the **Backend to Render/Railway** and **Frontend to Vercel/Netlify**, please refer to [DEPLOYMENT.md](file:///c:/Users/KADARBASHA/OneDrive/Desktop/hos%20front/DEPLOYMENT.md).

---

## 👥 Demo Login Credentials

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

---

## 📄 License
This project is open-source under the MIT License.
