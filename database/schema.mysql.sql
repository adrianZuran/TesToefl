-- ============================================================
-- TOEFL Interactive Simulator - MySQL / MariaDB Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS toefl_simulator
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE toefl_simulator;

CREATE TABLE IF NOT EXISTS participants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL DEFAULT 'Peserta TOEFL',
  target_score INT NOT NULL DEFAULT 550,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS test_attempts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  participant_id INT NOT NULL DEFAULT 1,
  participant_name VARCHAR(120) NOT NULL,
  launch_scope VARCHAR(32) NOT NULL,      -- 'full' | 'section1' | 'listeningBC' | 'section2' | 'section3'
  scope_label VARCHAR(120) NOT NULL,
  sim_mode VARCHAR(24) NOT NULL,          -- 'interactive' | 'exam'
  scaled_score INT NOT NULL,
  score_label VARCHAR(64) NOT NULL,
  total_questions INT NOT NULL,
  correct_count INT NOT NULL,
  wrong_count INT NOT NULL,
  unanswered_count INT NOT NULL,
  accuracy_percent INT NOT NULL,
  duration_used_seconds INT NOT NULL DEFAULT 0,
  breakdown_json LONGTEXT NOT NULL,
  answers_json LONGTEXT NOT NULL,
  flagged_json LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (participant_id) REFERENCES participants(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS attempt_answers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  attempt_id INT NOT NULL,
  question_id VARCHAR(24) NOT NULL,       -- e.g., 's1-31', 's2-16', 's3-1'
  section_id VARCHAR(24) NOT NULL,        -- 'section1' | 'section2' | 'section3'
  question_number INT NOT NULL,
  selected_option CHAR(1) NULL,           -- 'A', 'B', 'C', 'D', or NULL
  correct_option CHAR(1) NULL DEFAULT NULL,
  is_correct TINYINT(1) NOT NULL DEFAULT 0,
  is_flagged TINYINT(1) NOT NULL DEFAULT 0,
  FOREIGN KEY (attempt_id) REFERENCES test_attempts(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS active_sessions (
  id VARCHAR(32) PRIMARY KEY,             -- 'current'
  participant_id INT NOT NULL DEFAULT 1,
  launch_scope VARCHAR(32) NOT NULL,
  sim_mode VARCHAR(24) NOT NULL,
  current_index INT NOT NULL DEFAULT 0,
  initial_duration_seconds INT NOT NULL DEFAULT 0,
  timer_seconds INT NOT NULL,
  active_track_id VARCHAR(24) DEFAULT 'partB',
  audio_time DOUBLE DEFAULT 0,
  answers_json LONGTEXT NOT NULL,
  flagged_json LONGTEXT NOT NULL,
  checked_instant_json LONGTEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Default participant row
INSERT IGNORE INTO participants (id, name, target_score)
VALUES (1, 'Peserta TOEFL', 550);
