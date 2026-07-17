# Model Update Guide

Use this guide when replacing the VetGuard AI model.

## Where the model lives

```text
backend/app/model/best_model_artifact.joblib
```

## Expected artifact structure

The backend expects a Joblib file containing a dictionary with these keys:

```python
{
    "model_name": "...",
    "model": fitted_model_or_pipeline,
    "feature_columns": [...],
    "categorical_features": [...],
    "numerical_features": [...],
    "category_values": {...},
    "numeric_defaults": {...},
    "classes": [...],
    "test_metrics": {...}
}
```

The current uploaded model is:

```text
Tuned Logistic Regression
Accuracy: 0.568
Macro Precision: 0.571
Macro Recall: 0.568
Macro F1: 0.561
Classes: Helminthosis, Leptospirosis, Rabies, Ringworm, Scabies
```

## Important

If the model was trained with scikit-learn 1.2.2, deploy the backend with:

```text
PYTHON_VERSION=3.11.11
scikit-learn==1.2.2
```

## Updating locally

Copy the new model into:

```text
backend/app/model/best_model_artifact.joblib
```

Then run:

```bash
git add backend/app/model/best_model_artifact.joblib
git commit -m "Update ML model artifact"
git push
```

Redeploy the Render backend after pushing.
