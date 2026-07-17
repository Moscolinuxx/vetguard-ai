# VetGuard AI

VetGuard AI is a full-stack final-year project application for preliminary screening of selected dog-associated zoonotic diseases in dogs.

Project title: **Design and Implementation of a Machine Learning-Based System for Detecting Zoonotic Diseases in Dogs**

The application supports five disease classes:

- Rabies
- Leptospirosis
- Ringworm
- Scabies
- Helminthosis

The system is a decision-support prototype. It does not replace veterinary diagnosis, treatment, or laboratory confirmation.

## Project alignment

The app is synced with Chapters 1 to 3 of the project document:

- Chapter 1 problem: dog-associated zoonotic diseases can expose owners and the public, while early recognition is difficult because symptoms overlap.
- Chapter 1 aim: design and implement a machine-learning-based system for detecting selected zoonotic diseases in dogs using clinical symptoms, health history, and physical examination data.
- Chapter 2 scope: rabies, leptospirosis, ringworm, scabies, and helminthosis.
- Chapter 3 architecture: user input → input validation → preprocessing → model prediction → disease result → veterinary recommendation.
- Chapter 3 limitation: simulated data means the system is an academic prototype requiring veterinary validation.

## Stack

Frontend:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Vercel-ready demo fallback mode

Backend:

- FastAPI
- SQLite development database
- Joblib model artifact integration
- Register/login endpoints
- Dog profile endpoints
- Screening endpoint
- Disease library endpoint
- Reminder endpoint
- Admin analytics endpoint

Model:

- Tuned Logistic Regression
- Accuracy: 56.8%
- Macro Precision: 57.1%
- Macro Recall: 56.8%
- Macro F1: 56.1%
- Feature count: 26 model input features

## Frontend deployment on Vercel

Root Directory:

```text
frontend
```

Install Command:

```bash
npm install --no-audit --no-fund --package-lock=false
```

Build Command:

```bash
npm run build
```

Output Directory:

```text
.next
```

The frontend works in fallback mode if `NEXT_PUBLIC_API_URL` is not set. After deploying the backend, add:

```text
NEXT_PUBLIC_API_URL=https://your-render-backend.onrender.com
```

## Backend deployment on Render

Root Directory:

```text
backend
```

Build Command:

```bash
pip install -r requirements.txt
```

Start Command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Environment variables:

```text
PYTHON_VERSION=3.11.11
FRONTEND_ORIGIN=https://your-vercel-url.vercel.app
```

## Updating the model

Replace this file:

```text
backend/app/model/best_model_artifact.joblib
```

Then commit and push. The backend model service will load the artifact on startup.
