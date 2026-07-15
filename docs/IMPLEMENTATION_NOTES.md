# Implementation Notes

## Production corrections in v0.2

This version addresses the first usability review after frontend/backend deployment.

### Authentication
- The frontend no longer falls back to a demo user when `/auth/login` fails.
- Users must create an account or log in with an existing backend account.
- Demo seed data is now opt-in through `SEED_DEMO_DATA=true`.

### Model transparency
- The current backend uses an interpretable prototype risk engine.
- It is connected to the live backend, but it is not presented as a validated clinical diagnostic model.
- `/model/info` explains the model state clearly for reviewers and defense.

### UX cleanup
- The screening questionnaire has been reduced from a long list to a focused first-pass flow.
- Mobile and desktop now share the same navigation through a drawer/sidebar pattern.
- The system architecture page is hidden from public navigation and only appears for Admin users.

### Production backend start command
Use this on Render:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

For a local demo database, run:

```bash
SEED_DEMO_DATA=true python -m app.seed
```

On Windows PowerShell:

```powershell
$env:SEED_DEMO_DATA="true"; python -m app.seed
```
