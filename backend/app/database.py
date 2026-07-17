from __future__ import annotations
import json, os, sqlite3
from pathlib import Path
from typing import Any
DB_PATH = Path(os.getenv('DATABASE_PATH','./vetguard.db'))
def get_connection():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn=sqlite3.connect(DB_PATH); conn.row_factory=sqlite3.Row; return conn
def initialize_database():
    with get_connection() as conn:
        conn.executescript('''
        CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, full_name TEXT NOT NULL, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS dogs(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, data_json TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS screenings(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, dog_id TEXT NOT NULL, dog_name TEXT NOT NULL, data_json TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
        CREATE TABLE IF NOT EXISTS reminders(id TEXT PRIMARY KEY, user_id TEXT NOT NULL, data_json TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
        ''')
def loads(value: str) -> Any: return json.loads(value) if value else None
