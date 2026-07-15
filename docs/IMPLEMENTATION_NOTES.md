# Implementation Notes

## Why this design was chosen

The uploaded proposal describes a system for early screening, risk prioritization, decision support, and deployment. The app therefore focuses on a clear owner journey rather than a complex hospital EHR interface.

## What was adapted from ANNA conceptually

ANNA's useful lesson is modular ML deployment:

Input data → preprocessing → classifier → prediction output → storage → display

VetGuard AI adapts that into a dog-owner web flow:

Dog profile + symptoms + exposure questions → risk engine → risk level + recommendation → saved screening + report

## What is intentionally different from ANNA

ANNA is a backend platform for real-time integration of ML classifiers with veterinary EHR systems. VetGuard AI is a public-facing, simpler screening system for dog owners. The UI avoids heavy clinical workflows and emphasizes plain-language action.

## Main demo flow for defense

1. Register or login
2. Add dog profile
3. Start new screening
4. Answer symptoms
5. Answer serious warning signs
6. Answer human exposure questions
7. Add written observation
8. Receive AI risk result
9. View report
10. Create reminder

## Recommended deployment

- Frontend: Vercel
- Backend: Render, Railway, or Fly.io
- Database: PostgreSQL on Supabase, Neon, Railway, or Render
