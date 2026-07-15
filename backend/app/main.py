from __future__ import annotations

import hashlib
import json
import os
import uuid
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.database import get_connection, initialize_database, json_loads
from app.schemas import DogCreate, DogResponse, LoginRequest, RegisterRequest, ReminderCreate, ScreeningCreate, ScreeningResponse, UserResponse
from app.services.risk_engine import predict_risk

app = FastAPI(
    title="VetGuard AI API",
    description="AI-assisted screening API for dog-associated pet-human communicable disease risk.",
    version="0.1.0",
)

frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin, "http://127.0.0.1:3000", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def password_hash(password: str) -> str:
    # Prototype only. Use passlib/bcrypt/argon2 and JWT refresh tokens for production.
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


def camel_dog(row: dict[str, Any]) -> DogResponse:
    return DogResponse(
        id=row["id"],
        userId=row["user_id"],
        name=row["name"],
        breed=row["breed"] or "",
        age=row["age"] or "",
        sex=row["sex"] or "",
        weight=row["weight"] or "",
        vaccinationStatus=row["vaccination_status"] or "Unknown",
        rabiesVaccinationStatus=row["rabies_vaccination_status"] or "Not sure",
        dewormingStatus=row["deworming_status"] or "Unknown",
        tickFleaPreventionStatus=row["tick_flea_prevention_status"] or "Unknown",
        lastVetVisit=row["last_vet_visit"] or "",
        livingEnvironment=row["living_environment"] or "Mixed",
        contactWithOtherAnimals=row["contact_with_other_animals"] or "Sometimes",
        existingHealthCondition=row["existing_health_condition"] or "",
        currentRiskStatus=row["current_risk_status"],
        lastScreeningDate=row["last_screening_date"],
    )


@app.on_event("startup")
def startup() -> None:
    initialize_database()




@app.get("/")
def root() -> dict[str, str]:
    return {
        "service": "VetGuard AI API",
        "status": "running",
        "docs": "/docs",
        "health": "/health",
    }


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "VetGuard AI API"}


@app.post("/auth/register", response_model=UserResponse)
def register(payload: RegisterRequest) -> UserResponse:
    user_id = str(uuid.uuid4())
    try:
        with get_connection() as conn:
            conn.execute(
                "INSERT INTO users (id, full_name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)",
                (user_id, payload.fullName, payload.email.lower(), password_hash(payload.password), payload.role),
            )
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Email already exists or invalid request") from exc
    return UserResponse(id=user_id, fullName=payload.fullName, email=payload.email.lower(), role=payload.role)


@app.post("/auth/login")
def login(payload: LoginRequest) -> dict[str, Any]:
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM users WHERE email = ?", (payload.email.lower(),)).fetchone()
    if not row or row["password_hash"] != password_hash(payload.password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    user = UserResponse(id=row["id"], fullName=row["full_name"], email=row["email"], role=row["role"])
    return {"accessToken": f"dev-token-{user.id}", "user": user}


@app.get("/dogs", response_model=list[DogResponse])
def list_dogs(user_id: str) -> list[DogResponse]:
    with get_connection() as conn:
        rows = conn.execute("SELECT * FROM dogs WHERE user_id = ? ORDER BY created_at DESC", (user_id,)).fetchall()
    return [camel_dog(dict(row)) for row in rows]


@app.post("/dogs", response_model=DogResponse)
def create_dog(payload: DogCreate) -> DogResponse:
    dog_id = str(uuid.uuid4())
    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO dogs (
                id, user_id, name, breed, age, sex, weight, vaccination_status,
                rabies_vaccination_status, deworming_status, tick_flea_prevention_status,
                last_vet_visit, living_environment, contact_with_other_animals, existing_health_condition
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                dog_id,
                payload.userId,
                payload.name,
                payload.breed,
                payload.age,
                payload.sex,
                payload.weight,
                payload.vaccinationStatus,
                payload.rabiesVaccinationStatus,
                payload.dewormingStatus,
                payload.tickFleaPreventionStatus,
                payload.lastVetVisit,
                payload.livingEnvironment,
                payload.contactWithOtherAnimals,
                payload.existingHealthCondition,
            ),
        )
        row = conn.execute("SELECT * FROM dogs WHERE id = ?", (dog_id,)).fetchone()
    return camel_dog(dict(row))


@app.post("/screenings", response_model=ScreeningResponse)
def create_screening(payload: ScreeningCreate) -> ScreeningResponse:
    result = predict_risk(payload.symptoms, payload.exposure, payload.observation)
    status = "Pending" if result.riskLevel in ["High Risk", "Emergency Warning"] else "Closed"
    screening_id = str(uuid.uuid4())
    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO screenings (id, dog_id, dog_name, symptoms_json, exposure_json, observation, result_json, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                screening_id,
                payload.dogId,
                payload.dogName,
                json.dumps([item.model_dump() for item in payload.symptoms]),
                json.dumps([item.model_dump() for item in payload.exposure]),
                payload.observation,
                result.model_dump_json(),
                status,
            ),
        )
        conn.execute(
            "UPDATE dogs SET current_risk_status = ?, last_screening_date = DATE('now') WHERE id = ?",
            (result.riskLevel, payload.dogId),
        )
        row = conn.execute("SELECT *, DATE(created_at) as date FROM screenings WHERE id = ?", (screening_id,)).fetchone()
    return screening_response_from_row(dict(row))


@app.get("/screenings", response_model=list[ScreeningResponse])
def list_screenings(user_id: str | None = None) -> list[ScreeningResponse]:
    query = "SELECT screenings.*, DATE(screenings.created_at) as date FROM screenings"
    params: tuple[Any, ...] = ()
    if user_id:
        query += " JOIN dogs ON screenings.dog_id = dogs.id WHERE dogs.user_id = ?"
        params = (user_id,)
    query += " ORDER BY screenings.created_at DESC"
    with get_connection() as conn:
        rows = conn.execute(query, params).fetchall()
    return [screening_response_from_row(dict(row)) for row in rows]


def screening_response_from_row(row: dict[str, Any]) -> ScreeningResponse:
    return ScreeningResponse(
        id=row["id"],
        dogId=row["dog_id"],
        dogName=row["dog_name"],
        date=row["date"],
        symptoms=json_loads(row["symptoms_json"]),
        exposure=json_loads(row["exposure_json"]),
        observation=row["observation"] or "",
        result=json_loads(row["result_json"]),
        status=row["status"],
    )


@app.get("/model/info")
def model_info() -> dict[str, str]:
    return {
        "name": "VetGuard Zoonotic Risk Engine",
        "version": "v0.2-transparent-risk-engine",
        "status": "Prototype decision-support engine connected to backend",
        "inputType": "Structured symptom, exposure, vaccination, and observation text",
        "validation": "Pending trained ML validation dataset",
        "message": "This deployment uses an interpretable backend risk engine for preliminary screening. It is connected to the web app, but it is not yet a trained clinical diagnostic model.",
    }


@app.get("/diseases")
def diseases() -> list[dict[str, Any]]:
    path = Path(__file__).parent / "data" / "diseases.json"
    return json.loads(path.read_text(encoding="utf-8"))


@app.post("/reminders")
def create_reminder(payload: ReminderCreate) -> dict[str, Any]:
    reminder_id = str(uuid.uuid4())
    with get_connection() as conn:
        conn.execute(
            "INSERT INTO reminders (id, dog_id, title, frequency, next_date) VALUES (?, ?, ?, ?, ?)",
            (reminder_id, payload.dogId, payload.title, payload.frequency, payload.nextDate),
        )
    return {"id": reminder_id, **payload.model_dump()}


@app.get("/analytics/admin")
def admin_analytics() -> dict[str, Any]:
    with get_connection() as conn:
        total_users = conn.execute("SELECT COUNT(*) as count FROM users").fetchone()["count"]
        total_dogs = conn.execute("SELECT COUNT(*) as count FROM dogs").fetchone()["count"]
        total_screenings = conn.execute("SELECT COUNT(*) as count FROM screenings").fetchone()["count"]
        high_risk = conn.execute("SELECT COUNT(*) as count FROM screenings WHERE result_json LIKE '%High Risk%' OR result_json LIKE '%Emergency Warning%'").fetchone()["count"]
    return {
        "totalUsers": total_users,
        "totalDogs": total_dogs,
        "totalScreenings": total_screenings,
        "highRiskCases": high_risk,
        "modelVersion": "v0.1-transparent-risk-engine",
        "modelAccuracy": "Prototype pending validation",
    }
