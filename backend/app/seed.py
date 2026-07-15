from __future__ import annotations

from app.database import initialize_database, get_connection
from app.main import password_hash


def seed() -> None:
    initialize_database()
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
                "dog-002", "user-001", "Ruby", "Local breed", "1 year", "Female", "14 kg", "Incomplete",
                "Not sure", "Overdue", "Not active", "2026-03-22", "Outdoor", "Frequently", "Skin irritation", "Moderate Risk", "2026-06-25",
            ),
        )
    print("Seed completed. Login with dennis@example.com / password")


if __name__ == "__main__":
    seed()
