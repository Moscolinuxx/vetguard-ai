from __future__ import annotations

import json
import os
import sqlite3
from pathlib import Path
from typing import Any

DB_PATH = Path(os.getenv("DATABASE_PATH", "./vetguard.db"))


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database() -> None:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with get_connection() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                full_name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS dogs (
                id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL,
                name TEXT NOT NULL,
                breed TEXT,
                age TEXT,
                sex TEXT,
                weight TEXT,
                vaccination_status TEXT,
                rabies_vaccination_status TEXT,
                deworming_status TEXT,
                tick_flea_prevention_status TEXT,
                last_vet_visit TEXT,
                living_environment TEXT,
                contact_with_other_animals TEXT,
                existing_health_condition TEXT,
                current_risk_status TEXT DEFAULT 'Low Risk',
                last_screening_date TEXT DEFAULT 'Not screened yet',
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS screenings (
                id TEXT PRIMARY KEY,
                dog_id TEXT NOT NULL,
                dog_name TEXT NOT NULL,
                symptoms_json TEXT NOT NULL,
                exposure_json TEXT NOT NULL,
                observation TEXT,
                result_json TEXT NOT NULL,
                status TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS reminders (
                id TEXT PRIMARY KEY,
                dog_id TEXT NOT NULL,
                title TEXT NOT NULL,
                frequency TEXT NOT NULL,
                next_date TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            """
        )


def row_to_dict(row: sqlite3.Row | None) -> dict[str, Any] | None:
    return dict(row) if row else None


def json_loads(value: str) -> Any:
    return json.loads(value) if value else None
