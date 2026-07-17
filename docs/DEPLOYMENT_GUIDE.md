# VetGuard AI Deployment Guide

## Vercel Frontend

Import the GitHub repository and use:

- Root Directory: `frontend`
- Install Command: `npm install --no-audit --no-fund --package-lock=false`
- Build Command: `npm run build`
- Output Directory: `.next`

Do not upload a `package-lock.json`. This project intentionally disables package-lock generation to avoid Vercel npm registry lock issues.

The frontend works without `NEXT_PUBLIC_API_URL` using browser demo storage. To connect the FastAPI backend, set:

```text
NEXT_PUBLIC_API_URL=https://your-render-backend.onrender.com
```

## Render Backend

- Root Directory: `backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Environment: `PYTHON_VERSION=3.11.11`
- Environment: `FRONTEND_ORIGIN=https://your-vercel-url.vercel.app`

Do not run a seed command. There is no default demo login.
