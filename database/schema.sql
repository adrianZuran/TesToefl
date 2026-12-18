-- ============================================================
-- TOEFL Interactive Simulator - Relational Database Schema
-- Compatible with SQLite, MySQL 8+, and PostgreSQL
-- ============================================================

CREATE TABLE IF NOT EXISTS participants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name VARCHAR(120) NOT NULL DEFAULT 'Peserta TOEFL',
  target_score INTEGER NOT NULL DEFAULT 550,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS test_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  participant_id INTEGER NOT NULL DEFAULT 1,
  participant_name VARCHAR(120) NOT NULL,
  launch_scope VARCHAR(32) NOT NULL,      -- 'full' | 'section1' | 'listeningBC' | 'section2' | 'section3'
  scope_label VARCHAR(120) NOT NULL,
  sim_mode VARCHAR(24) NOT NULL,          -- 'interactive' | 'exam'
  scaled_score INTEGER NOT NULL,
  score_label VARCHAR(64) NOT NULL,
  total_questions INTEGER NOT NULL,
  correct_count INTEGER NOT NULL,
  wrong_count INTEGER NOT NULL,
  unanswered_count INTEGER NOT NULL,
  accuracy_percent INTEGER NOT NULL,
  duration_used_seconds INTEGER NOT NULL DEFAULT 0,
  breakdown_json TEXT NOT NULL,           -- JSON summary per section/part
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (participant_id) REFERENCES participants(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS attempt_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  attempt_id INTEGER NOT NULL,
  question_id VARCHAR(24) NOT NULL,       -- e.g., 's1-31', 's2-16', 's3-1'
  section_id VARCHAR(24) NOT NULL,        -- 'section1' | 'section2' | 'section3'
  question_number INTEGER NOT NULL,
  selected_option CHAR(1),                -- 'A', 'B', 'C', 'D', or NULL
  correct_option CHAR(1) NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT 0,
  is_flagged BOOLEAN NOT NULL DEFAULT 0,
  FOREIGN KEY (attempt_id) REFERENCES test_attempts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS active_sessions (
  id VARCHAR(32) PRIMARY KEY,             -- 'current'
  participant_id INTEGER NOT NULL DEFAULT 1,
  launch_scope VARCHAR(32) NOT NULL,
  sim_mode VARCHAR(24) NOT NULL,
  current_index INTEGER NOT NULL DEFAULT 0,
  timer_seconds INTEGER NOT NULL,
  active_track_id VARCHAR(24) DEFAULT 'partB',
  audio_time REAL DEFAULT 0,
  answers_json TEXT NOT NULL,
  flagged_json TEXT NOT NULL,
  checked_instant_json TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Default participant row
INSERT INTO participants (id, name, target_score)
VALUES (1, 'Peserta TOEFL', 550);
