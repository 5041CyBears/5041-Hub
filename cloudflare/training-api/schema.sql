-- 5041 training database (Cloudflare D1: 5041-training)
-- Paste this whole file into the D1 Console and run it once.
-- It is safe to run again: it never deletes or changes existing data.

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  display_name TEXT NOT NULL,
  program TEXT NOT NULL DEFAULT 'FRC',
  code_salt TEXT NOT NULL,
  code_hash TEXT NOT NULL,
  session_version INTEGER NOT NULL DEFAULT 1,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_seen_at TEXT
);

CREATE TABLE IF NOT EXISTS module_progress (
  student_id INTEGER NOT NULL REFERENCES students(id),
  module_id TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT '{}',
  steps_done INTEGER NOT NULL DEFAULT 0,
  steps_total INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, module_id)
);

CREATE TABLE IF NOT EXISTS module_completions (
  student_id INTEGER NOT NULL REFERENCES students(id),
  module_id TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, module_id)
);

CREATE TABLE IF NOT EXISTS mentor_signoffs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id),
  module_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  mentor_name TEXT NOT NULL,
  signed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (student_id, module_id, skill_id)
);

CREATE TABLE IF NOT EXISTS login_failures (
  bucket TEXT PRIMARY KEY,
  failures INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);
