from __future__ import annotations

import os

from app.database import get_connection, initialize_database
from app.main import password_hash


def seed(force: bool = False) -> None:
    """Seed demo data only when intentionally requested.

    In production, do not run this automatically unless SEED_DEMO_DATA=true.
    This prevents users from logging in with a default demo account on the live app.
    """
    should_seed = force or os.getenv("SEED_DEMO_DATA", "false").lower() == "true"
    initialize_database()
    if not should_seed:
        print("Database initialized. Demo seed skipped. Set SEED_DEMO_DATA=true to create demo data.")
        return

    with get_connection() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO users (id, full_name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)",
            ("user-001", "Dennis Adeoti", "dennis@example.com", password_hash("password"), "Dog Owner"),
        )
        conn.execute(
            """
            INSERT OR IGNORE INTO dogs (
              id, user_id, name, breed, age, sex, weight, vaccination_status,
              rabies_vaccination_status, deworming_status, tick_flea_prevention_status,
              last_vet_visit, living_environment, contact_with_other_animals, existing_health_condition,
              current_risk_status, last_screening_date
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                "dog-001", "user-001", "Bruno", "German Shepherd", "3 years", "Male", "28 kg", "Up to date",
                "Vaccinated", "Due soon", "Active", "2026-06-14", "Mixed", "Sometimes", "None reported", "Low Risk", "2026-07-01",
            ),
        )
    print("Demo seed completed. Login with dennis@example.com / password")


if __name__ == "__main__":
    seed()
