from __future__ import annotations

from app.schemas import ExposureAnswer, PredictionResult, SymptomAnswer

EMERGENCY_TERMS = ["bitten", "aggression", "drooling", "unable to walk", "seizures", "breathing with difficulty", "blood"]
SKIN_TERMS = ["scratching", "skin patches", "wounds", "rashes", "hair loss"]
GUT_TERMS = ["vomiting", "diarrhea", "worms", "visible parasites", "lost weight"]
SYSTEMIC_TERMS = ["fever", "weak", "tired", "refusing food"]


def predict_risk(symptoms: list[SymptomAnswer], exposure: list[ExposureAnswer], observation: str) -> PredictionResult:
    """Transparent prototype risk engine.

    Replace this function with a trained ML model after dataset preparation.
    It is intentionally interpretable for final-year defense and responsible AI review.
    """
    yes_symptoms = [item for item in symptoms if item.answer == "Yes"]
    yes_exposure = [item for item in exposure if item.answer == "Yes"]
    text = " ".join([item.question for item in yes_symptoms] + [item.question for item in yes_exposure] + [observation]).lower()

    score = 12
    score += len(yes_symptoms) * 5
    score += len(yes_exposure) * 4
    score += len([item for item in symptoms if item.severity == "Severe"]) * 10
    score += len([item for item in symptoms if item.duration == "More than 1 week"]) * 4

    if any(term in text for term in EMERGENCY_TERMS):
        score += 25
    if "rabies" in text or "bite" in text or "saliva" in text:
        score += 12
    if "not vaccinated" in text or "not sure" in text:
        score += 8

    score = max(5, min(98, score))

    if score >= 80:
        risk_level = "Emergency Warning"
    elif score >= 60:
        risk_level = "High Risk"
    elif score >= 35:
        risk_level = "Moderate Risk"
    else:
        risk_level = "Low Risk"

    exposure_score = len(yes_exposure) * 12 + (20 if "bite" in text else 0) + (12 if "saliva" in text else 0)
    if exposure_score >= 55:
        human_exposure_risk = "High Risk"
    elif exposure_score >= 25:
        human_exposure_risk = "Moderate Risk"
    else:
        human_exposure_risk = "Low Risk"

    possible_category = "Routine monitoring / low zoonotic risk"
    if any(term in text for term in EMERGENCY_TERMS):
        possible_category = "Possible severe bite/rabies-related exposure risk"
    elif any(term in text for term in SKIN_TERMS):
        possible_category = "Possible skin, fungal, or parasitic condition"
    elif any(term in text for term in GUT_TERMS):
        possible_category = "Possible gastrointestinal or parasitic infection"
    elif any(term in text for term in SYSTEMIC_TERMS):
        possible_category = "Possible systemic infectious condition"

    key_symptoms = [item.question.replace("?", "") for item in yes_symptoms[:5]] or ["No major symptom selected"]

    if risk_level == "Emergency Warning":
        recommendation = "Treat this as urgent. Keep the dog separated safely and contact a qualified veterinarian immediately. If a bite, scratch, or saliva exposure occurred, seek medical advice quickly."
    elif risk_level == "High Risk":
        recommendation = "Schedule veterinary care as soon as possible, reduce close contact, improve hygiene, and monitor humans who had close exposure."
    elif risk_level == "Moderate Risk":
        recommendation = "Monitor symptoms closely, clean the dog’s environment, reduce risky contact, and arrange a veterinary check if signs persist."
    else:
        recommendation = "Continue routine care, vaccination, hygiene, and periodic screening."

    explanation = "The system combined the dog profile, symptom pattern, duration, severity, and human exposure answers to estimate a preliminary zoonotic risk category. This is not a diagnosis."

    return PredictionResult(
        riskScore=score,
        riskLevel=risk_level,  # type: ignore[arg-type]
        humanExposureRisk=human_exposure_risk,  # type: ignore[arg-type]
        confidence=max(65, min(92, 70 + len(yes_symptoms) * 2)),
        possibleDiseaseCategory=possible_category,
        keySymptoms=key_symptoms,
        recommendation=recommendation,
        explanation=explanation,
    )
