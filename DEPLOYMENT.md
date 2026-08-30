# 🚀 Deployment Guide — Hospital Management System

This repository contains a full-stack Hospital Management System with a **Django REST Framework** backend and a **React + Vite** frontend.

---

## 🏗️ Architecture Overview
- **Backend**: Django 5 + Django REST Framework + JWT Authentication (Gunicorn + WhiteNoise)
- **Frontend**: React 19 + Vite + React Router + Axios
- **Database**: PostgreSQL (Cloud) or SQLite (Default local fallback)

---

## 🌟 Quickest Free Deployment Option (Render Backend + Vercel Frontend)

### Step 1: Deploy Backend on Render (Free)
1. Sign in to [Render.com](https://render.com/).
2. Click **New +** → **Web Service**.
3. Connect your GitHub repository: `https://github.com/sketch3809-max/Hospital-management-project.git`.
4. Configure the service:
   - **Name**: `hospital-management-api`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `./build.sh` (or `pip install -r requirements.txt && python manage.py collectstatic --no-input && python manage.py migrate && python manage.py seed_hospital_data`)
   - **Start Command**: `gunicorn config.wsgi:application --bind 0.0.0.0:$PORT`
5. Under **Environment Variables**, add:
   - `SECRET_KEY`: (generate any strong random string)
   - `DEBUG`: `False`
   - `CORS_ALLOW_ALL_ORIGINS`: `True`
   - *(Optional for PostgreSQL)* `DATABASE_URL`: Your PostgreSQL connection string (Render provides free PostgreSQL databases under New + → PostgreSQL).
   - *(Optional AI)* `GROQ_API_KEY`: Your Groq API key for the AI symptom checker.
6. Click **Deploy Web Service**.
7. Once deployed, copy your backend URL (e.g. `https://hospital-management-api.onrender.com`).

---

### Step 2: Deploy Frontend on Vercel (Free)
1. Sign in to [Vercel.com](https://vercel.com/).
2. Click **Add New...** → **Project**.
3. Import your GitHub repository: `sketch3809-max/Hospital-management-project`.
4. In the configuration window:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click `Edit` and select `front-end`.
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Expand **Environment Variables** and add:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://hospital-management-api.onrender.com/api` *(replace with your actual backend URL + `/api`)*
6. Click **Deploy**.
7. Your frontend is now live! Open the generated Vercel URL and log in.

---

## 🔑 Default Seed Accounts

When the backend runs `seed_hospital_data`, the following test accounts are available:

| Role | Username | Password | Dashboard URL |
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

## 💻 Local Development Setup

### Backend:
```bash
cd backend
python -m venv venv
venv\Scripts\activate      # Windows (Linux/Mac: source venv/bin/activate)
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_hospital_data
python manage.py runserver
```

### Frontend:
```bash
cd front-end
npm install
npm run dev
```
Open `http://localhost:5173/login`
