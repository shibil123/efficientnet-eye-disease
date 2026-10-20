# RetinaAI – AI-Assisted Retinal Disease Screening

> **EfficientNet-Based Eye Disease Detection Using Retinal Fundus Images**
> College Project | ~40% Implementation Complete

---

## Abstract

RetinaAI is a research prototype web application designed to assist in the screening of two major
eye diseases — **Diabetic Retinopathy (DR)** and **Glaucoma** — through automated analysis of
retinal fundus photographs. The system proposes the use of the EfficientNet deep learning
architecture trained on the ODIR-5K dataset. This submission covers the frontend dashboard, image
upload workflow, results layout, screening history, and API scaffolding.

> ⚠ **Medical Disclaimer:** This application is a research prototype and is **not intended to
> replace professional ophthalmological diagnosis**.

---

## Objectives

1. Build a complete frontend for an AI-powered retinal screening system.
2. Implement image upload, validation, and preview workflows.
3. Design a results page that clearly indicates pending model integration.
4. Scaffold a FastAPI backend ready for future EfficientNet model integration.
5. Present a professional, college-ready dashboard suitable for project review.

---

## Technologies Used

| Layer     | Technology                                      |
|-----------|--------------------------------------------------|
| Frontend  | React 18, Vite, TypeScript, Tailwind CSS v3      |
| Routing   | React Router v6                                  |
| Charts    | Recharts                                         |
| Icons     | Lucide React                                     |
| Backend   | Python FastAPI (scaffold)                        |
| Dataset   | ODIR-5K Retinal Fundus Image Dataset             |
| AI Model  | EfficientNet-B0 / B3 (planned — not yet trained) |

---

## Project Structure

```
efficientnet-eye-disease/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
│
├── src/
│   ├── main.tsx              # React entry point
│   ├── App.tsx               # Router and routes
│   ├── index.css             # Global styles + Tailwind
│   │
│   ├── types/
│   │   └── index.ts          # Shared TypeScript types
│   │
│   ├── services/
│   │   ├── api.ts            # API calls with offline fallback
│   │   └── uploadService.ts  # File validation utilities
│   │
│   ├── utils/
│   │   └── helpers.ts        # Date formatting, demo data
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── TopNav.tsx
│   │   │   └── DashboardLayout.tsx
│   │   ├── common/
│   │   │   ├── Disclaimer.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── dashboard/
│   │   │   ├── StatsCard.tsx
│   │   │   ├── DiseaseChart.tsx
│   │   │   ├── ActivityChart.tsx
│   │   │   └── RecentTable.tsx
│   │   └── upload/
│   │       ├── DropZone.tsx
│   │       ├── ImagePreview.tsx
│   │       └── ProgressBar.tsx
│   │
│   └── pages/
│       ├── LandingPage.tsx
│       ├── DashboardPage.tsx
│       ├── UploadPage.tsx
│       ├── ResultsPage.tsx
│       ├── HistoryPage.tsx
│       └── AboutPage.tsx
│
├── backend/
│   ├── main.py               # FastAPI application
│   └── requirements.txt
│
└── README.md
```

---

## Installation

### Prerequisites

- Node.js 18+ and npm
- Python 3.10+ (for backend, optional)

### Frontend

```bash
# From the project root
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Backend (Optional)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run backend
python main.py
```

Backend will be available at http://localhost:8000.
API docs: http://localhost:8000/docs

---

## Running the Application

```bash
npm run dev
```

Navigate to:
- Landing Page: http://localhost:5173/
- Dashboard:    http://localhost:5173/dashboard
- Upload:       http://localhost:5173/upload
- Results:      http://localhost:5173/results
- History:      http://localhost:5173/history
- About:        http://localhost:5173/about

---

## Implementation Summary

### ✅ Features That Actually Work

| Feature | Status |
|---------|--------|
| Landing page with hero, features, workflow | ✅ Working |
| Dashboard with stats and interactive charts | ✅ Working |
| Drag-and-drop image upload | ✅ Working |
| File type and size validation | ✅ Working |
| Image preview with dimensions | ✅ Working |
| Remove/replace uploaded image | ✅ Working |
| Upload progress animation | ✅ Working |
| Results page (pending-model state) | ✅ Working |
| Screening history with search/filter | ✅ Working |
| Pagination in history | ✅ Working |
| Download sample report (TXT) | ✅ Working |
| Responsive mobile navigation | ✅ Working |
| Persistent upload metadata (localStorage) | ✅ Working |
| Navigation between all 6 pages | ✅ Working |

### 🖼 Features That Are UI-Only (No Real Data)

| Feature | Note |
|---------|------|
| Dashboard stats (Total, Awaiting, Completed) | Demo numbers |
| Disease distribution pie chart | Demo percentages |
| Screening activity area chart | Demo monthly data |
| Recent screenings table | Demo records |
| History records | Demo demonstration data |

### 🔌 Features Awaiting Backend Integration

| Feature | Requirement |
|---------|-------------|
| Real image upload to server | FastAPI backend running |
| Real screening history | Database connected |
| Image quality assessment | Backend preprocessing |

### 🤖 Features Awaiting EfficientNet Training

| Feature | Requirement |
|---------|-------------|
| DR prediction and confidence score | Model trained + integrated |
| Glaucoma prediction and confidence score | Model trained + integrated |
| Grad-CAM visualization | Model inference |

---

## Limitations

- The EfficientNet model has not been trained yet.
- No real database is connected; demo data is shown.
- Image analysis returns a pending-model status only.
- No fabricated disease predictions are ever displayed.

---

## Future Work

1. Finalize and verify eye-level labels from ODIR-5K dataset.
2. Complete image preprocessing (CLAHE, normalization, augmentation).
3. Train EfficientNet-B0/B3 for DR and Glaucoma binary classification.
4. Evaluate model with accuracy, F1-score, AUC-ROC.
5. Integrate trained model with FastAPI `/api/analyze` endpoint.
6. Connect PostgreSQL database for persistent screening records.
7. Add Grad-CAM visualization for model explainability.
8. Deploy to cloud platform.
9. Conduct testing and validation.
