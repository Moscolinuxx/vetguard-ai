# VetGuard AI

A full-stack final-year project prototype for **AI-assisted early screening of pet-human communicable disease risk in dogs**.

This project is designed around the proposal goal: early recognition, risk prioritization, decision support, and a deployable prototype interface for dog-associated zoonotic disease screening.

## What is included

- **Frontend:** Next.js App Router + TypeScript + Tailwind CSS
- **Backend:** FastAPI + SQLite development database
- **AI layer:** Transparent prototype risk engine that can later be replaced with a trained ML model
- **Core users:** Dog Owner, Veterinary Officer, Admin
- **Core flow:** Register/Login → Add Dog → New Screening → Symptoms → Human Exposure → AI Result → Report → Reminder

## Folder structure

```txt
vetguard_ai_app/
  frontend/       Next.js web application
  backend/        FastAPI REST API and risk engine
  docs/           Architecture and implementation notes
```

## Quick start

### 1. Backend

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
python -m app.seed  # initializes database only by default
uvicorn app.main:app --reload
```

Backend runs at:

```txt
http://localhost:8000
```

API docs:

```txt
http://localhost:8000/docs
```

Demo data is now opt-in. To create the demo login locally, run `SEED_DEMO_DATA=true python -m app.seed` on macOS/Linux or `$env:SEED_DEMO_DATA="true"; python -m app.seed` on Windows PowerShell.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Frontend runs at:

```txt
http://localhost:3000
```

## Current AI behavior

The first version uses a transparent risk-scoring engine instead of pretending to be a final diagnostic model. It checks:

- number of selected symptoms
- severity and duration
- serious warning signs
- bite/scratch/saliva exposure
- human household exposure risk
- observation text keywords

It returns:

- Low Risk
- Moderate Risk
- High Risk
- Emergency Warning

This is safer for a final-year prototype because the project is positioned as **AI-assisted preliminary screening**, not confirmed diagnosis.

## Next upgrade path

After collecting or preparing a structured dataset, replace `backend/app/services/risk_engine.py` with a trained model pipeline using:

- Logistic Regression
- Random Forest
- Support Vector Machine
- Gradient Boosting

The frontend and backend are already structured so the model output can keep the same API response format.

## Safety wording

The app includes this disclaimer on result/report flows:

> This system provides AI-assisted preliminary screening only. It is not a replacement for professional veterinary diagnosis or medical advice. For serious symptoms, dog bites, or suspected human exposure, contact a qualified veterinarian or healthcare provider immediately.


## v0.2 production polish

- Login now requires a real backend account. The frontend no longer falls back to mock user data.
- Demo data seeding is opt-in with `SEED_DEMO_DATA=true`.
- The mobile layout now uses the same navigation structure as desktop through a drawer menu.
- The architecture page is not linked publicly and is only shown inside the Admin navigation.
- The current model is clearly labelled as a connected prototype risk engine, not a validated diagnosis model.
