# VetGuard AI Architecture

## User Interface Layer

Next.js web app for:

- Dog owners
- Veterinary officers
- Admin users

The design follows a simple, owner-friendly dashboard flow so first-time users are not overwhelmed by clinical terminology.

## Authentication Layer

Prototype login and registration support three roles:

- Dog Owner
- Veterinary Officer
- Admin

Production version should add JWT authentication, refresh tokens, bcrypt/argon2 password hashing, protected routes, and server-side authorization.

## Backend API Layer

FastAPI provides REST endpoints for:

- user registration and login
- dog profile management
- symptom screening submission
- risk result generation
- screening history
- disease library
- reminders
- admin analytics

## AI Model Layer

The current version uses an interpretable risk engine. It can be replaced with a supervised ML model trained on structured data.

Expected future model inputs:

- dog age, breed, sex, vaccination status
- rabies vaccination status
- deworming status
- living environment
- symptoms
- severity
- duration
- bite/scratch/saliva exposure
- vulnerable household members
- written observation features

Expected outputs:

- risk score
- risk category
- possible disease category
- confidence score
- recommended action

## Decision Support Layer

The result is not a diagnosis. It supports action decisions:

- monitor symptoms
- improve hygiene
- isolate the dog safely when necessary
- visit a veterinary clinic
- seek human medical advice after bite/scratch/saliva exposure

## Database Layer

SQLite is used for development. PostgreSQL is recommended for deployment.

Tables:

- users
- dogs
- screenings
- reminders

## Report Layer

Report page renders a PDF-style report with dog profile, symptoms, human exposure, AI risk result, recommendation, and disclaimer.

## Flow

Dog owner creates profile → Adds dog → Starts screening → Answers symptoms → Answers human exposure questions → AI predicts risk → Result is saved → Report is generated → Vet/Admin can review high-risk cases.
