# 🏥 Hospital Management System with AI — Frontend Structure

```
front-end/
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
│
├── public/
│   └── favicon.svg
│
└── src/
    ├── App.jsx                          # Root app component
    ├── main.jsx                         # Entry point (wraps with AuthProvider)
    │
    ├── api/                             # Raw Axios API layer
    │   ├── axios.js                     # Axios instance + interceptors (token refresh)
    │   ├── auth.js                      # Login, register, logout, getMe, updateMe
    │   ├── appointments.js              # Appointments, prescriptions, lab reports, invoices
    │   └── patients.js                  # Patient CRUD + medical history
    │
    ├── assets/                          # Static assets
    │   ├── hero.png
    │   ├── react.svg
    │   └── vite.svg
    │
    ├── components/                      # Reusable UI components (31 files)
    │   │
    │   │  ── Admin ──
    │   ├── AdminSidebar.jsx
    │   ├── AdminTopbar.jsx
    │   │
    │   │  ── Doctor ──
    │   ├── DoctorSidebar.jsx
    │   ├── DoctorTopbar.jsx
    │   ├── DoctorCard.jsx
    │   ├── AppointmentTable.jsx
    │   │
    │   │  ── Patient ──
    │   ├── PatientSidebar.jsx
    │   ├── PatientTopbar.jsx
    │   ├── PatientCard.jsx
    │   │
    │   │  ── Reception ──
    │   ├── ReceptionSidebar.jsx
    │   ├── ReceptionTopbar.jsx
    │   ├── ReceptionCard.jsx
    │   ├── ReceptionTable.jsx
    │   │
    │   │  ── Laboratory ──
    │   ├── LaboratorySidebar.jsx
    │   ├── LaboratoryTopbar.jsx
    │   ├── LaboratoryCard.jsx
    │   ├── LaboratoryTable.jsx
    │   ├── LabReportTable.jsx
    │   │
    │   │  ── Pharmacy ──
    │   ├── PharmacySidebar.jsx
    │   ├── PharmacyTopbar.jsx
    │   ├── PharmacyCard.jsx
    │   ├── PharmacyTable.jsx
    │   ├── PrescriptionTable.jsx
    │   │
    │   │  ── Billing ──
    │   ├── BillingSidebar.jsx
    │   ├── BillingTopbar.jsx
    │   ├── BillingCard.jsx
    │   ├── BillingTable.jsx
    │   │
    │   │  ── Shared ──
    │   ├── Navbar.jsx                   # Landing page navbar
    │   ├── Hero.jsx                     # Landing page hero section
    │   ├── Footer.jsx                   # Landing page footer
    │   ├── ServiceCard.jsx              # Landing page service cards
    │   ├── ProtectedRoute.jsx           # Auth + role-based route guard
    │   ├── LoadingSpinner.jsx           # Reusable loading spinner
    │   ├── SuccessMessage.jsx           # Reusable success toast
    │   └── ErrorMessage.jsx             # Reusable error toast
    │
    ├── context/                         # React Context
    │   └── AuthContext.jsx              # Global auth state (user, login, logout, roles)
    │
    ├── hooks/                           # Custom React hooks
    │   ├── useAuth.js                   # Auth convenience hook with role checks
    │   └── useFetch.js                  # Reusable data-fetching hook
    │
    ├── layouts/                         # Reusable layout wrappers
    │   └── DashboardLayout.jsx          # Sidebar + topbar + content layout
    │
    ├── pages/                           # Page-level components (22 files + 1 subfolder)
    │   │
    │   │  ── Public ──
    │   ├── LandingPage.jsx              # Home / landing page
    │   ├── Login.jsx                    # Login page
    │   ├── Register.jsx                 # User registration page
    │   ├── Unauthorized.jsx             # 403 access denied page
    │   ├── NotFound.jsx                 # 404 page not found
    │   │
    │   │  ── Dashboards ──
    │   ├── DoctorDashboard.jsx
    │   ├── PatientDashboard.jsx
    │   ├── ReceptionDashboard.jsx
    │   ├── LaboratoryDashboard.jsx
    │   ├── PharmacyDashboard.jsx
    │   ├── BillingDashboard.jsx
    │   ├── dashboard/
    │   │   └── AdminDashboard.jsx
    │   │
    │   │  ── Features ──
    │   ├── AppointmentBooking.jsx       # Book appointment form
    │   ├── PrescriptionManagement.jsx   # Create/manage prescriptions
    │   ├── LabReport.jsx                # Upload lab reports
    │   ├── LabTests.jsx                 # Request lab tests
    │   ├── PharmacyInventory.jsx        # Add medicine to inventory
    │   ├── MedicineStock.jsx            # View medicine stock
    │   ├── MedicineIssue.jsx            # Issue medicine to patients
    │   ├── BillingPayment.jsx           # Generate bills / payments
    │   ├── PaymentHistory.jsx           # View payment history
    │   ├── Invoice.jsx                  # Generate invoices
    │   ├── AISymptomAssistant.jsx       # AI-powered symptom checker
    │   ├── ProfileSettings.jsx          # User profile & settings
    │   └── RegisterPatient.jsx          # Register new patient
    │
    ├── routes/                          # Routing configuration
    │   └── AppRoutes.jsx                # All routes with ProtectedRoute guards
    │
    ├── services/                        # Organized API service layer (7 files)
    │   ├── doctors.js                   # Doctor CRUD + departments
    │   ├── appointments.js              # Appointments + prescriptions
    │   ├── pharmacy.js                  # Medicine CRUD + issues + low stock
    │   ├── laboratory.js                # Lab reports + test requests
    │   ├── billing.js                   # Invoices + payments + revenue
    │   ├── ai.js                        # AI symptom analysis + suggestions
    │   └── dashboard.js                 # Dashboard stats per role
    │
    └── styles/                          # CSS stylesheets (28 files)
        ├── landing.css                  # Landing page styles
        ├── login.css                    # Login page styles
        ├── register.css                 # Register page styles
        ├── dashboard.css                # Shared dashboard + logout button styles
        ├── admin.css                    # Admin dashboard styles
        ├── doctor.css                   # Doctor dashboard styles
        ├── patient.css                  # Patient dashboard styles
        ├── reception.css                # Reception dashboard styles
        ├── laboratory.css               # Laboratory dashboard styles
        ├── pharmacy.css                 # Pharmacy dashboard styles
        ├── billing.css                  # Billing dashboard styles
        ├── appointment.css              # Appointment booking styles
        ├── prescription.css             # Prescription management styles
        ├── labreport.css                # Lab report styles
        ├── labTests.css                 # Lab test request styles
        ├── pharmacyInventory.css        # Pharmacy inventory styles
        ├── medicineStock.css            # Medicine stock styles
        ├── medicineIssue.css            # Medicine issue styles
        ├── billingPayment.css           # Billing payment styles
        ├── paymentHistory.css           # Payment history styles
        ├── invoice.css                  # Invoice styles
        ├── aiSymptom.css                # AI symptom assistant styles
        ├── profile.css                  # Profile settings styles
        ├── registerPatient.css          # Register patient styles
        ├── loading.css                  # Loading spinner styles
        ├── messages.css                 # Success/error message styles
        ├── unauthorized.css             # Unauthorized page styles
        └── notFound.css                 # 404 page styles
```

## 📊 File Count Summary

| Folder       | Files | Purpose                                    |
|-------------|-------|--------------------------------------------|
| `api/`      | 4     | Raw Axios instance + API calls             |
| `assets/`   | 3     | Static images and icons                    |
| `components/`| 31   | Reusable UI components                     |
| `context/`  | 1     | Global auth state management               |
| `hooks/`    | 2     | Custom React hooks                         |
| `layouts/`  | 1     | Reusable dashboard layout                  |
| `pages/`    | 23    | Page-level components                      |
| `routes/`   | 1     | React Router configuration                 |
| `services/` | 7     | Organized API service layer                |
| `styles/`   | 28    | CSS stylesheets                            |
| **Total**   | **101** | **Complete frontend files**              |
