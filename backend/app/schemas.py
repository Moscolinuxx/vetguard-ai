from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, EmailStr, Field

RiskLevel = Literal["Low Risk", "Moderate Risk", "High Risk", "Emergency Warning"]


class RegisterRequest(BaseModel):
    fullName: str = Field(min_length=2)
    email: EmailStr
    password: str = Field(min_length=4)
    role: Literal["Dog Owner", "Veterinary Officer", "Admin"] = "Dog Owner"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    fullName: str
    email: str
    role: str


class DogCreate(BaseModel):
    userId: str
    name: str
    breed: str = ""
    age: str = ""
    sex: str = ""
    weight: str = ""
    vaccinationStatus: str = "Unknown"
    rabiesVaccinationStatus: str = "Not sure"
    dewormingStatus: str = "Unknown"
    tickFleaPreventionStatus: str = "Unknown"
    lastVetVisit: str = ""
    livingEnvironment: str = "Mixed"
    contactWithOtherAnimals: str = "Sometimes"
    existingHealthCondition: str = ""


class DogResponse(DogCreate):
    id: str
    currentRiskStatus: RiskLevel
    lastScreeningDate: str


class SymptomAnswer(BaseModel):
    question: str
    answer: Literal["Yes", "No", "Not Sure"]
    severity: Literal["Mild", "Moderate", "Severe"] | None = None
    duration: Literal["Today", "2-3 days", "1 week", "More than 1 week"] | None = None


class ExposureAnswer(BaseModel):
    question: str
    answer: Literal["Yes", "No", "Not Sure"]


class PredictionResult(BaseModel):
    riskScore: int
    riskLevel: RiskLevel
    humanExposureRisk: RiskLevel
    confidence: int
    possibleDiseaseCategory: str
    keySymptoms: list[str]
    recommendation: str
    explanation: str


class ScreeningCreate(BaseModel):
    dogId: str
    dogName: str
    symptoms: list[SymptomAnswer]
    exposure: list[ExposureAnswer]
    observation: str = ""


class ScreeningResponse(ScreeningCreate):
    id: str
    date: str
    result: PredictionResult
    status: Literal["Pending", "Reviewed", "Referred", "Closed"]


class ReminderCreate(BaseModel):
    dogId: str
    title: str
    frequency: str
    nextDate: str
