require("dotenv").config();

const path = require("path");
const express = require("express");
const mysql = require("mysql2/promise");

const PORT = Number(process.env.PORT || 3000);
const DB_NAME = (process.env.DB_NAME || "toefl_simulator").replace(/[^a-zA-Z0-9_]/g, "");

const baseDbConfig = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || ""
};

let pool = null;
let schemaInitialized = false;
let initPromise = null;

function parseJsonSafe(raw, fallback) {
  if (raw == null) return fallback;
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
}

function toEpochMs(value) {
  if (!value) return Date.now();
  const ts = new Date(value).getTime();
  return Number.isFinite(ts) ? ts : Date.now();
}

function parseQuestionKey(questionId) {
  const match = String(questionId).match(/^s([123])-(\d+)$/i);
  if (!match) {
    return { sectionId: "section1", questionNumber: 0 };
  }
  return {
    sectionId: `section${match[1]}`,
    questionNumber: Number(match[2])
  };
}

function mapAttemptRow(row) {
  return {
    id: row.id,
    participantName: row.participant_name,
    launchScope: row.launch_scope,
    scopeLabel: row.scope_label,
    simMode: row.sim_mode,
    scaledScore: row.scaled_score,
    scoreLabel: row.score_label,
    totalQuestions: row.total_questions,
    correct: row.correct_count,
    wrong: row.wrong_count,
    unanswered: row.unanswered_count,
    accuracy: row.accuracy_percent,
    durationUsedSeconds: row.duration_used_seconds,
    breakdown: parseJsonSafe(row.breakdown_json, []),
    answers: parseJsonSafe(row.answers_json, {}),
    flagged: parseJsonSafe(row.flagged_json, {}),
    createdAt: toEpochMs(row.created_at)
  };
}

function mapSessionRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    launchScope: row.launch_scope,
    simMode: row.sim_mode,
    currentIndex: row.current_index,
    initialDurationSeconds: row.initial_duration_seconds,
    timerSeconds: row.timer_seconds,
    activeTrackId: row.active_track_id,
    audioTime: Number(row.audio_time || 0),
    answers: parseJsonSafe(row.answers_json, {}),
    flagged: parseJsonSafe(row.flagged_json, {}),
    checkedInstant: parseJsonSafe(row.checked_instant_json, {}),
    updatedAt: toEpochMs(row.updated_at)
  };
}

async function ensureDbReady() {
  if (pool && schemaInitialized) return pool;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const bootstrapConn = await mysql.createConnection(baseDbConfig);
    try {
      await bootstrapConn.query(
        `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
    } finally {
      await bootstrapConn.end();
    }

    if (!pool) {
      pool = mysql.createPool({
        ...baseDbConfig,
        database: DB_NAME,
        waitForConnections: true,
        connectionLimit: 10
      });
    }

    await pool.query(`
      CREATE TABLE IF NOT EXISTS participants (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(120) NOT NULL DEFAULT 'Peserta TOEFL',
        target_score INT NOT NULL DEFAULT 550,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS test_attempts (
        id INT PRIMARY KEY AUTO_INCREMENT,
        participant_id INT NOT NULL DEFAULT 1,
        participant_name VARCHAR(120) NOT NULL,
        launch_scope VARCHAR(32) NOT NULL,
        scope_label VARCHAR(120) NOT NULL,
        sim_mode VARCHAR(24) NOT NULL,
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
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS attempt_answers (
        id INT PRIMARY KEY AUTO_INCREMENT,
        attempt_id INT NOT NULL,
        question_id VARCHAR(24) NOT NULL,
        section_id VARCHAR(24) NOT NULL,
        question_number INT NOT NULL,
        selected_option CHAR(1) NULL,
        correct_option CHAR(1) NULL DEFAULT NULL,
        is_correct TINYINT(1) NOT NULL DEFAULT 0,
        is_flagged TINYINT(1) NOT NULL DEFAULT 0,
        FOREIGN KEY (attempt_id) REFERENCES test_attempts(id) ON DELETE CASCADE
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS active_sessions (
        id VARCHAR(32) PRIMARY KEY,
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
      )
    `);

    await pool.query(
      "INSERT IGNORE INTO participants (id, name, target_score) VALUES (1, 'Peserta TOEFL', 550)"
    );

    schemaInitialized = true;
    return pool;
  })();

  try {
    return await initPromise;
  } finally {
    initPromise = null;
  }
}

async function getProfileFromDb(db) {
  await db.query(
    "INSERT IGNORE INTO participants (id, name, target_score) VALUES (1, 'Peserta TOEFL', 550)"
  );
  const [rows] = await db.query("SELECT id, name, target_score, updated_at FROM participants WHERE id = 1");
  const row = rows[0];
  return {
    id: "default",
    name: row ? row.name : "Peserta TOEFL",
    targetScore: row ? Number(row.target_score) : 550,
    updatedAt: row ? toEpochMs(row.updated_at) : Date.now()
  };
}

async function saveProfileToDb(db, data) {
  const name = String(data?.name || "Peserta TOEFL").trim() || "Peserta TOEFL";
  const targetScore = Number(data?.targetScore) || 550;
  await db.query(
    `INSERT INTO participants (id, name, target_score)
     VALUES (1, ?, ?)
     ON DUPLICATE KEY UPDATE name = VALUES(name), target_score = VALUES(target_score)`,
    [name.slice(0, 120), targetScore]
  );
  return getProfileFromDb(db);
}

async function getSessionFromDb(db) {
  const [rows] = await db.query("SELECT * FROM active_sessions WHERE id = 'current'");
  return mapSessionRow(rows[0]);
}

async function saveSessionToDb(db, session) {
  await db.query(
    `INSERT INTO active_sessions (
      id, participant_id, launch_scope, sim_mode, current_index,
      initial_duration_seconds, timer_seconds, active_track_id, audio_time,
      answers_json, flagged_json, checked_instant_json
    ) VALUES ('current', 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      launch_scope = VALUES(launch_scope),
      sim_mode = VALUES(sim_mode),
      current_index = VALUES(current_index),
      initial_duration_seconds = VALUES(initial_duration_seconds),
      timer_seconds = VALUES(timer_seconds),
      active_track_id = VALUES(active_track_id),
      audio_time = VALUES(audio_time),
      answers_json = VALUES(answers_json),
      flagged_json = VALUES(flagged_json),
      checked_instant_json = VALUES(checked_instant_json)`,
    [
      session.launchScope || "full",
      session.simMode || "interactive",
      Number(session.currentIndex || 0),
      Number(session.initialDurationSeconds || 0),
      Number(session.timerSeconds || 0),
      session.activeTrackId || "partB",
      Number(session.audioTime || 0),
      JSON.stringify(session.answers || {}),
      JSON.stringify(session.flagged || {}),
      JSON.stringify(session.checkedInstant || {})
    ]
  );
  return getSessionFromDb(db);
}

async function insertAttemptToDb(db, attempt) {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query(
      "INSERT IGNORE INTO participants (id, name, target_score) VALUES (1, 'Peserta TOEFL', 550)"
    );

    const createdAtDate = attempt.createdAt ? new Date(attempt.createdAt) : new Date();
    const answers = attempt.answers || {};
    const flagged = attempt.flagged || {};
    const breakdown = attempt.breakdown || [];

    const [result] = await conn.query(
      `INSERT INTO test_attempts (
        participant_id, participant_name, launch_scope, scope_label, sim_mode,
        scaled_score, score_label, total_questions, correct_count, wrong_count,
        unanswered_count, accuracy_percent, duration_used_seconds,
        breakdown_json, answers_json, flagged_json, created_at
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(attempt.participantName || "Peserta TOEFL").slice(0, 120),
        attempt.launchScope || "full",
        String(attempt.scopeLabel || "TOEFL Practice").slice(0, 120),
        attempt.simMode || "interactive",
        Number(attempt.scaledScore || 0),
        String(attempt.scoreLabel || "Estimasi TOEFL ITP").slice(0, 64),
        Number(attempt.totalQuestions || 0),
        Number(attempt.correct || 0),
        Number(attempt.wrong || 0),
        Number(attempt.unanswered || 0),
        Number(attempt.accuracy || 0),
        Number(attempt.durationUsedSeconds || 0),
        JSON.stringify(breakdown),
        JSON.stringify(answers),
        JSON.stringify(flagged),
        createdAtDate
      ]
    );

    const attemptId = result.insertId;
    const questionIds = Array.from(new Set([...Object.keys(answers), ...Object.keys(flagged)]));

    if (questionIds.length > 0) {
      const answerRows = questionIds.map((qId) => {
        const { sectionId, questionNumber } = parseQuestionKey(qId);
        const selected = answers[qId] ? String(answers[qId]).slice(0, 1) : null;
        const isFlagged = flagged[qId] ? 1 : 0;
        return [attemptId, qId, sectionId, questionNumber, selected, null, 0, isFlagged];
      });

      await conn.query(
        `INSERT INTO attempt_answers (
          attempt_id, question_id, section_id, question_number,
          selected_option, correct_option, is_correct, is_flagged
        ) VALUES ?`,
        [answerRows]
      );
    }

    await conn.commit();
    const [rows] = await db.query("SELECT * FROM test_attempts WHERE id = ?", [attemptId]);
    return mapAttemptRow(rows[0]);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

const app = express();
app.use(express.json({ limit: "5mb" }));

// Serve static frontend files
app.use(express.static(__dirname));

// Middleware to obtain an initialized MySQL pool
async function requireDb(req, res, next) {
  try {
    req.db = await ensureDbReady();
    next();
  } catch (err) {
    res.status(503).json({
      ok: false,
      engine: "MySQL",
      error: `Koneksi MySQL gagal: ${err.message}`
    });
  }
}

app.get("/api/health", requireDb, async (req, res) => {
  await req.db.query("SELECT 1");
  res.json({ ok: true, engine: "MySQL", database: DB_NAME });
});

app.get("/api/profile", requireDb, async (req, res, next) => {
  try {
    res.json(await getProfileFromDb(req.db));
  } catch (err) {
    next(err);
  }
});

app.put("/api/profile", requireDb, async (req, res, next) => {
  try {
    res.json(await saveProfileToDb(req.db, req.body));
  } catch (err) {
    next(err);
  }
});

app.get("/api/session", requireDb, async (req, res, next) => {
  try {
    res.json(await getSessionFromDb(req.db));
  } catch (err) {
    next(err);
  }
});

app.put("/api/session", requireDb, async (req, res, next) => {
  try {
    res.json(await saveSessionToDb(req.db, req.body || {}));
  } catch (err) {
    next(err);
  }
});

app.delete("/api/session", requireDb, async (req, res, next) => {
  try {
    await req.db.query("DELETE FROM active_sessions WHERE id = 'current'");
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.get("/api/attempts", requireDb, async (req, res, next) => {
  try {
    const [rows] = await req.db.query("SELECT * FROM test_attempts ORDER BY created_at DESC, id DESC");
    res.json(rows.map(mapAttemptRow));
  } catch (err) {
    next(err);
  }
});

app.get("/api/attempts/:id", requireDb, async (req, res, next) => {
  try {
    const [rows] = await req.db.query("SELECT * FROM test_attempts WHERE id = ?", [Number(req.params.id)]);
    if (!rows[0]) {
      return res.status(404).json({ error: "Attempt tidak ditemukan." });
    }
    res.json(mapAttemptRow(rows[0]));
  } catch (err) {
    next(err);
  }
});

app.post("/api/attempts", requireDb, async (req, res, next) => {
  try {
    const created = await insertAttemptToDb(req.db, req.body || {});
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

app.delete("/api/attempts/:id", requireDb, async (req, res, next) => {
  try {
    await req.db.query("DELETE FROM test_attempts WHERE id = ?", [Number(req.params.id)]);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.get("/api/export", requireDb, async (req, res, next) => {
  try {
    const [profile, activeSession, [attemptRows]] = await Promise.all([
      getProfileFromDb(req.db),
      getSessionFromDb(req.db),
      req.db.query("SELECT * FROM test_attempts ORDER BY created_at DESC, id DESC")
    ]);
    res.json({
      app: "TOEFL Interactive Simulator",
      version: 1,
      exportedAt: new Date().toISOString(),
      profile,
      activeSession,
      attempts: attemptRows.map(mapAttemptRow)
    });
  } catch (err) {
    next(err);
  }
});

app.post("/api/import", requireDb, async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload || typeof payload !== "object") {
      return res.status(400).json({ error: "Format file backup tidak valid." });
    }
    if (payload.profile) {
      await saveProfileToDb(req.db, payload.profile);
    }
    if (payload.activeSession) {
      await saveSessionToDb(req.db, payload.activeSession);
    }
    if (Array.isArray(payload.attempts)) {
      for (const att of payload.attempts) {
        await insertAttemptToDb(req.db, att);
      }
    }
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.delete("/api/reset", requireDb, async (req, res, next) => {
  try {
    await req.db.query("DELETE FROM active_sessions");
    await req.db.query("DELETE FROM test_attempts");
    await req.db.query(
      `INSERT INTO participants (id, name, target_score)
       VALUES (1, 'Peserta TOEFL', 550)
       ON DUPLICATE KEY UPDATE name = 'Peserta TOEFL', target_score = 550`
    );
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, _next) => {
  console.error("[API Error]", err);
  res.status(500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`TOEFL Simulator server running at http://localhost:${PORT}`);
  ensureDbReady()
    .then(() => {
      console.log(`Connected to MySQL database "${DB_NAME}" at ${baseDbConfig.host}:${baseDbConfig.port}`);
    })
    .catch((err) => {
      console.warn(`Warning: MySQL belum terhubung (${err.message}). Frontend akan memakai fallback lokal sampai MySQL aktif.`);
    });
});
