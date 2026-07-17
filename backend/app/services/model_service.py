from __future__ import annotations

from pathlib import Path
from typing import Any

import joblib
import pandas as pd

MODEL_PATH = Path(__file__).resolve().parents[1] / "model" / "best_model_artifact.joblib"

DISEASE_CLASSES = ["Helminthosis", "Leptospirosis", "Rabies", "Ringworm", "Scabies"]

MODEL_METRICS = {
    "accuracy": 0.568,
    "macroPrecision": 0.5710155994126976,
    "macroRecall": 0.568,
    "macroF1": 0.5612520409607837,
}

DEFAULT_NUMERIC_VALUES = {
    "Age_Months": 91.0,
    "Weight_kg": 18.0,
    "Body_Temperature_C": 39.2,
    "Heart_Rate_bpm": 95.0,
    "Respiratory_Rate_bpm": 24.0,
    "Cardio_Respiratory_Index": 4.0,
}

DEFAULT_CATEGORICAL_VALUES = {
    "Breed": "Mongrel",
    "Sex": "Male",
    "Vaccination_Status": "Partial",
    "Deworming_Status": "Unknown",
    "Vomiting": "No",
    "Diarrhea": "No",
    "Bloody_Stool": "No",
    "Eye_Discharge": "No",
    "Weakness": "No",
    "Fever": "No",
    "Skin_Lesions": "No",
    "Hair_Loss": "No",
    "Excessive_Salivation": "No",
    "Aggression_Level": "Low",
    "Mucous_Membrane_State": "Normal Pink",
    "Physical_Condition": "Healthy",
    "General_Appearance": "Active",
    "Parasite_Presence": "No",
    "Tick_Infestation": "No",
    "Flea_Infestation": "No",
}

_artifact: dict[str, Any] | None = None


def load_artifact() -> dict[str, Any]:
    """Load the saved Joblib model artifact once per backend process."""
    global _artifact
    if _artifact is None:
        _artifact = joblib.load(MODEL_PATH)
    return _artifact


def _metric(metrics: dict[str, Any], key: str, fallback: float) -> float:
    return float(metrics.get(key, fallback))


def model_info() -> dict[str, Any]:
    """Return model metadata for the frontend Admin and Architecture pages."""
    try:
        artifact = load_artifact()
        metrics = artifact.get("test_metrics", {})
        return {
            "modelName": artifact.get("model_name", "Tuned Logistic Regression"),
            "modelType": "Supervised multiclass classifier loaded from Joblib artifact",
            "accuracy": _metric(metrics, "Accuracy", MODEL_METRICS["accuracy"]),
            "macroPrecision": _metric(metrics, "Macro Precision", MODEL_METRICS["macroPrecision"]),
            "macroRecall": _metric(metrics, "Macro Recall", MODEL_METRICS["macroRecall"]),
            "macroF1": _metric(metrics, "Macro F1", MODEL_METRICS["macroF1"]),
            "classes": artifact.get("classes", DISEASE_CLASSES),
            "featureCount": len(artifact.get("feature_columns", [])),
            "status": "Backend ML model connected",
            "disclaimer": (
                "This is a preliminary screening model trained on simulated dog-health records. "
                "It is not a veterinary diagnosis or laboratory confirmation."
            ),
        }
    except Exception as exc:
        return {
            "modelName": "VetGuard fallback model",
            "modelType": "Fallback decision-support engine",
            **MODEL_METRICS,
            "classes": DISEASE_CLASSES,
            "featureCount": 26,
            "status": f"Model artifact could not load: {exc}",
            "disclaimer": "Preliminary screening only.",
        }


def _safe_feature_row(model_input: dict[str, Any], feature_columns: list[str], artifact: dict[str, Any]) -> dict[str, Any]:
    """Create one model-ready row using the exact columns saved with the model."""
    numeric_defaults = artifact.get("numeric_defaults", DEFAULT_NUMERIC_VALUES)
    category_values = artifact.get("category_values", {})
    row: dict[str, Any] = {}

    for column in feature_columns:
        if column in model_input and model_input[column] not in (None, ""):
            row[column] = model_input[column]
            continue

        if column in numeric_defaults:
            row[column] = numeric_defaults[column]
        elif column in DEFAULT_CATEGORICAL_VALUES:
            row[column] = DEFAULT_CATEGORICAL_VALUES[column]
        elif column in category_values and category_values[column]:
            row[column] = category_values[column][0]
        else:
            row[column] = "Unknown"

    return row


def human_exposure_risk(exposure: dict[str, Any]) -> str:
    score = sum(1 for value in exposure.values() if bool(value))
    if exposure.get("biteOrScratch") or score >= 4:
        return "High Risk"
    if score >= 2:
        return "Moderate Risk"
    return "Low Risk"


def _fallback_prediction(model_input: dict[str, Any], exposure: dict[str, Any], observation: str) -> tuple[str, int, list[dict[str, Any]]]:
    """Readable fallback used only when the Joblib model cannot be loaded."""
    scores = {disease: 10 for disease in DISEASE_CLASSES}
    if model_input.get("Excessive_Salivation") == "Yes" or model_input.get("Aggression_Level") == "High":
        scores["Rabies"] += 30
    if model_input.get("Fever") == "Yes" or model_input.get("Vomiting") == "Yes":
        scores["Leptospirosis"] += 20
    if model_input.get("Skin_Lesions") == "Yes" or model_input.get("Hair_Loss") == "Yes":
        scores["Ringworm"] += 18
        scores["Scabies"] += 16
    if model_input.get("Diarrhea") == "Yes" or model_input.get("Parasite_Presence") == "Yes":
        scores["Helminthosis"] += 24
    if exposure.get("biteOrScratch") or "bite" in observation.lower() or "scratch" in observation.lower():
        scores["Rabies"] += 16

    ranking_pairs = sorted(scores.items(), key=lambda item: item[1], reverse=True)
    total = sum(scores.values())
    ranking = [{"label": label, "probability": round((score / total) * 100)} for label, score in ranking_pairs]
    disease = ranking[0]["label"]
    confidence = max(50, min(82, ranking[0]["probability"] + 32))
    return disease, confidence, ranking


def predict(model_input: dict[str, Any], exposure: dict[str, Any], observation: str = "") -> dict[str, Any]:
    """Generate the final screening result returned to the frontend."""
    human_risk = human_exposure_risk(exposure)
    mode = "Backend ML Model"

    try:
        artifact = load_artifact()
        model = artifact["model"]
        feature_columns = artifact.get("feature_columns", [])
        row = _safe_feature_row(model_input, feature_columns, artifact)
        frame = pd.DataFrame([row], columns=feature_columns)

        raw_prediction = model.predict(frame)[0]
        disease = str(raw_prediction)

        if hasattr(model, "predict_proba"):
            probabilities = model.predict_proba(frame)[0]
            classes = [str(value) for value in getattr(model, "classes_", artifact.get("classes", DISEASE_CLASSES))]
            ranking = sorted(
                [{"label": label, "probability": round(float(probability) * 100)} for label, probability in zip(classes, probabilities)],
                key=lambda item: item["probability"],
                reverse=True,
            )
            confidence = int(ranking[0]["probability"])
        else:
            confidence = 60
            ranking = [{"label": disease, "probability": confidence}]
    except Exception:
        disease, confidence, ranking = _fallback_prediction(model_input, exposure, observation)
        mode = "Backend fallback engine"

    if disease == "Rabies" or human_risk == "High Risk" or exposure.get("biteOrScratch"):
        risk_level = "Emergency Warning"
    elif confidence >= 70:
        risk_level = "High Risk"
    elif confidence >= 45:
        risk_level = "Moderate Risk"
    else:
        risk_level = "Low Risk"

    if risk_level == "Emergency Warning":
        recommendation = (
            "Treat this as urgent. Keep the dog safely separated and contact a qualified veterinarian immediately. "
            "If a person was bitten, scratched, or exposed to saliva, seek medical advice promptly."
        )
    else:
        recommendation = (
            "Consult a qualified veterinarian for clinical examination and confirmation. "
            "Use this output as preliminary decision support, not as a final diagnosis."
        )

    return {
        "predictedDisease": disease,
        "confidence": confidence,
        "probabilityRanking": ranking,
        "riskLevel": risk_level,
        "humanExposureRisk": human_risk,
        "recommendation": recommendation,
        "explanation": (
            "The system processed dog characteristics, vaccination and deworming history, symptoms, vital signs, "
            "parasite indicators, and human-exposure answers using the saved multiclass model artifact where available."
        ),
        "mode": mode,
    }
