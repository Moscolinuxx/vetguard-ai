# Project Document Synchronisation

This application has been synced with Chapters 1 to 3 of the project document.

## Project title

Design and Implementation of a Machine Learning-Based System for Detecting Zoonotic Diseases in Dogs.

## Chapter One alignment

The application reflects the problem that dog-associated zoonotic diseases can expose dog owners, handlers, and the public to infection. It also reflects the fact that early recognition is difficult because several diseases share symptoms such as fever, vomiting, weakness, diarrhoea, skin lesions, hair loss, salivation, and behavioural change.

The aim implemented in the app is to provide a machine-learning-based preliminary screening system using dog symptoms, health history, physical findings, and exposure-related information.

## Chapter Two alignment

The disease library and screening workflow are limited to the five disease classes reviewed in the literature:

1. Rabies
2. Leptospirosis
3. Ringworm
4. Scabies
5. Helminthosis

The app avoids treatment prescription and presents results as decision support.

## Chapter Three alignment

The system follows the architecture described in the methodology:

1. User-interface layer: collects dog characteristics, symptoms, vital signs, parasite indicators, and exposure answers.
2. Preprocessing layer: validates and arranges the input into the model feature structure.
3. Prediction layer: loads the saved Joblib artifact and predicts one of the five disease classes.
4. Output layer: displays predicted disease, confidence, risk level, recommendation, and report.

The system flow is:

```text
user input → input validation → preprocessing → model prediction → disease result → veterinary recommendation
```

## Model limitation statement

The model is trained on simulated dog-health records. Its output is preliminary and must not be presented as confirmed veterinary diagnosis. Real clinical deployment would require validation using ethically obtained veterinary records.
