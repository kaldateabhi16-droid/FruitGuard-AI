# 🍃 FruitGuard AI — Deep Learning Fruit Disease Diagnosis & Agricultural Advisory Platform

FruitGuard AI is a full-stack, production-grade agricultural diagnostics platform powered by **8 TensorFlow/Keras neural network models**. It detects plant diseases across 6 major fruit crops, estimates disease severity percentages, and delivers customized agronomic treatment protocols and exportable PDF certificates.

---

## 🌟 Key Features

1. **Gatekeeper Image Validation**:
   - `fruit_or_not.keras` prevents non-fruit imagery from polluting diagnostic logs.
2. **Multi-Crop Classification**:
   - `fruit_classifier.keras` classifies uploaded samples into **Apple, Guava, Mango, Orange, Papaya, and Pomegranate**. This model is distributed separately; see the download instructions below.
3. **Dedicated Pathology Models**:
   - 6 specialized models diagnose specific fungal, bacterial, and pest diseases (e.g. Scab, Rot, Blotch, Canker, Greening, Anthracnose, Ring Spot, Bacterial Blight, Fruit Fly).
4. **Calibrated Severity Engine**:
   - Computes infection index percentage and categorizes severity tiers (`Healthy`, `Mild`, `Moderate`, `Severe`).
5. **Integrated Treatment Knowledge Base**:
   - Immediate Actions, Organic & Chemical Treatment Protocols, Prevention, and Routine Scouting Guidelines.
6. **PDF Diagnostic Certificate Export**:
   - Dynamic report generation via ReportLab with analysis IDs, timestamps, pathology metrics, and advisory plans.
7. **Secure Authentication & Scoped Telemetry**:
   - JWT authentication, bcrypt password hashing, SQLite + SQLAlchemy relational storage, and personal diagnostic histories.
8. **Startup-Grade UI/UX**:
   - Built with React, Vite, Tailwind CSS, Lucide icons, Recharts, glassmorphism, animated scanning progress, and responsive layouts.

---

## 📁 Project Architecture

```
fruitguard/
├── backend/
│   ├── api/
│   │   ├── auth.py             # User signup, login, JWT token verification
│   │   ├── analysis.py         # Image upload, ML execution pipeline, history, delete
│   │   ├── dashboard.py        # Real aggregated metrics, fruit health distributions
│   │   ├── diseases.py         # Comprehensive disease knowledge base encyclopedia
│   │   ├── profile.py          # User profile details and updates
│   │   └── report.py           # Clean PDF diagnostic report generation (ReportLab)
│   ├── database/
│   │   ├── database.py         # SQLite engine & session setup
│   │   ├── models.py           # SQLAlchemy User and Analysis tables
│   │   └── crud.py             # Reusable DB operations
│   ├── models/                 # 8 Keras neural network model files (.keras)
│   ├── services/
│   │   ├── model_loader.py     # Singleton cached loader for all 8 Keras models
│   │   ├── prediction.py       # Sequential pipeline (Gatekeeper -> Fruit -> Disease)
│   │   ├── severity.py         # Calibrated severity percentage & tier classification
│   │   └── treatment.py        # Curated agricultural treatment guidance repository
│   ├── uploads/                # Saved uploaded images served statically
│   ├── main.py                 # FastAPI application with CORS and route mounting
│   └── test_backend.py         # Full integration test suite
│
└── frontend/
    ├── src/
    │   ├── components/         # Navbar, Footer, SeverityGauge, StatCard, StatusBadges
    │   ├── context/            # AuthContext (JWT management & global user state)
    │   ├── layouts/            # MainLayout (with ambient lighting and navbar)
    │   ├── pages/
    │   │   ├── LandingPage.jsx       # Hero, visual workflow, feature cards
    │   │   ├── LoginPage.jsx         # Modern glassmorphic login
    │   │   ├── SignUpPage.jsx        # Registration with validation
    │   │   ├── DashboardPage.jsx     # Overview metrics, charts (Recharts)
    │   │   ├── NewAnalysisPage.jsx   # Drag & drop, animated multi-step progress scanner
    │   │   ├── ResultPage.jsx        # Deep dive diagnostic report, severity gauge, PDF export
    │   │   ├── HistoryPage.jsx       # Filterable analysis list (fruit, disease, severity, search)
    │   │   ├── DiseaseKnowledgePage.jsx # Comprehensive fruit pathology encyclopedia
    │   │   └── ProfilePage.jsx       # User stats, account settings
    │   ├── services/
    │   │   └── api.js          # Configured Axios instance with JWT interceptors
    │   ├── App.jsx             # React Router routing & ProtectedRoute wrappers
    │   ├── index.css           # Tailwind custom gradients, glass effects, animations
    │   └── main.jsx
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

---

## 🚀 Running the Application

### Download the Fruit Classifier Model

The `fruit_classifier.keras` model is not included in this repository due to size constraints. Download it from [this link](https://files.catbox.moe/xskstr.keras) and save it as `backend/models/fruit_classifier.keras` before starting the backend. The other model files are included in the repository.

### Fresh Install: Dependencies

Install the backend dependencies from the repository root. The following commands use Windows PowerShell:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

Install the frontend dependencies in the same terminal:

```powershell
cd frontend
npm ci
cd ..
```

Download the Fruit Classifier Model above before starting the backend.

### 1. Start FastAPI Backend

```bash
cd backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Backend API documentation is accessible at `http://localhost:8000/docs`.

### 2. Start React Frontend

```bash
cd frontend
npm run dev
```

Frontend application will be live at `http://localhost:5173`.
