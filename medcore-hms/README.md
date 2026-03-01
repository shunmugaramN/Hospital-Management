# 🏥 MedCore HMS — React Frontend

A production-grade **Hospital Management System** frontend built with React 18, React Router v6, and Recharts.

---

## 📁 Folder Structure

```
medcore-hms/
├── public/
│   └── index.html                  # HTML shell
├── src/
│   ├── App.jsx                     # Root component + routes
│   ├── index.js                    # React entry point
│   │
│   ├── assets/                     # Static assets (images, icons)
│   │
│   ├── components/
│   │   ├── common/                 # Reusable UI atoms
│   │   │   ├── Avatar.jsx          # Coloured initials avatar
│   │   │   ├── Badge.jsx           # Status/type pill badge
│   │   │   ├── DataHeader.jsx      # Search + filter + action toolbar
│   │   │   ├── EmptyState.jsx      # No-data placeholder
│   │   │   ├── Pagination.jsx      # Page number controls
│   │   │   ├── StatCard.jsx        # KPI dashboard card
│   │   │   └── index.js            # Barrel export
│   │   │
│   │   ├── forms/                  # Domain-specific forms
│   │   │   ├── FormField.jsx       # Unified input/select/textarea field
│   │   │   ├── DoctorForm.jsx      # Doctor registration/edit form
│   │   │   ├── NurseForm.jsx       # Nurse registration/edit form
│   │   │   ├── EmployeeForm.jsx    # Employee add/edit form
│   │   │   ├── PatientForm.jsx     # Shared In/Out patient form
│   │   │   └── index.js
│   │   │
│   │   ├── layout/                 # Page chrome
│   │   │   ├── AppShell.jsx        # Sidebar + Topbar + <Routes>
│   │   │   ├── Sidebar.jsx         # Navigation sidebar
│   │   │   └── Topbar.jsx          # Header bar
│   │   │
│   │   └── modals/                 # Overlay dialogs
│   │       ├── Modal.jsx           # Base modal shell (ESC-close, overlay-click-close)
│   │       ├── ConfirmModal.jsx    # Yes/No confirmation
│   │       ├── ProfileModal.jsx    # Universal view-profile overlay
│   │       ├── FormModal.jsx       # Modal wrapping any form component
│   │       └── index.js
│   │
│   ├── constants/
│   │   ├── departments.js          # DEPARTMENTS, DEPT_META, STATUS_BADGE, enums
│   │   └── routes.js               # ROUTES + PAGE_TITLES
│   │
│   ├── context/
│   │   ├── AuthContext.jsx         # Login / logout / session state
│   │   └── ToastContext.jsx        # Global toast notifications
│   │
│   ├── data/
│   │   └── mockData.js             # Demo dataset (24 doctors, 18 nurses, patients…)
│   │
│   ├── hooks/
│   │   ├── useCrudData.js          # create / update / deactivate / restore / patchField
│   │   └── usePagedData.js         # search + filter + pagination
│   │
│   ├── pages/
│   │   ├── LoginPage.jsx           # Login form + role tabs + demo creds
│   │   ├── Dashboard.jsx           # KPI cards + patient trend charts
│   │   ├── DoctorsPage.jsx         # Doctor CRUD table + modals
│   │   ├── NursesPage.jsx          # Nurse CRUD table + modals
│   │   ├── EmployeesPage.jsx       # Staff CRUD table + modals
│   │   ├── InPatientsPage.jsx      # In-patient management + Discharge flow
│   │   ├── OutPatientsPage.jsx     # Out-patient / appointment management
│   │   ├── DepartmentsPage.jsx     # Department cards + staff drill-down
│   │   ├── SearchPage.jsx          # Global search across all entities
│   │   └── SettingsPage.jsx        # Profile · Password · API config
│   │
│   ├── services/
│   │   └── api.js                  # Axios instance + all REST API calls
│   │
│   ├── styles/
│   │   ├── index.css               # CSS variables + global resets
│   │   ├── components.css          # Shared UI component styles
│   │   ├── layout.css              # Sidebar · Topbar · AppShell styles
│   │   └── modals.css              # Modal · Toast · Login styles
│   │
│   └── utils/
│       ├── formatters.js           # formatDate, formatCurrency, getInitials…
│       └── validators.js           # Form validation rules per domain
│
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- Backend running at `http://localhost:8080` (Spring Boot HMS)

### Install & Run

```bash
cd medcore-hms
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

---

## 🔑 Demo Login Credentials

| Role        | Username    | Password   |
|-------------|-------------|------------|
| Admin       | `admin`     | `admin123` |
| Doctor      | `doctor`    | `doc123`   |
| Receptionist| `reception` | `rec123`   |

---

## 📡 Backend API Endpoints Consumed

| Feature        | Endpoints                                   |
|----------------|---------------------------------------------|
| Doctors        | `GET/POST/PUT/DELETE /api/doctors`          |
| Nurses         | `GET/POST/PUT/DELETE /api/nurses`           |
| Employees      | `GET/POST/PUT/DELETE /api/employees`        |
| In-Patients    | `GET/POST/PUT/DELETE /api/in-patients`      |
| Discharge      | `PATCH /api/in-patients/{id}/discharge`     |
| Out-Patients   | `GET/POST/PUT/DELETE /api/out-patients`     |
| Search         | `GET /api/*/search?q=term`                  |
| By Department  | `GET /api/*/department/{dept}`              |

Configure the API base URL in **Settings → API Configuration** or via `REACT_APP_API_URL` env variable.

---

## ✨ Features

| Feature                    | Details                                      |
|----------------------------|----------------------------------------------|
| 🔐 Auth                    | Role-based login (Admin · Doctor · Reception)|
| 👨‍⚕️ Doctor Management    | Full CRUD, search, dept filter, pagination   |
| 👩‍⚕️ Nurse Management     | Shift tracking, specialization filter        |
| 🧑‍💼 Staff Management     | Designation, salary, employee type           |
| 🏥 In-Patients             | Admit · Edit · Discharge · Remove            |
| 🏃 Out-Patients            | Register · Reschedule · Discharge            |
| 🏛️ Departments             | Visual cards + drill-down staff list         |
| 🔍 Global Search           | Cross-entity real-time search with tabs      |
| 📊 Dashboard               | Line & bar charts · KPI stat cards           |
| ✅ Form Validation          | Inline field-level error messages            |
| 🗑️ Soft Delete             | Deactivate (reversible) — matches backend    |
| 📱 Responsive              | Mobile-friendly sidebar collapse             |
