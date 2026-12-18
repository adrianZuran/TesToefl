(() => {
  const L = window.TOEFL_LISTENING;
  const S = window.TOEFL_STRUCTURE;
  const R = window.TOEFL_READING;
  const DB = window.TOEFL_DB;

  // ==================== STATE ====================
  const state = {
    simMode: "interactive", // 'interactive' | 'exam'
    launchScope: "full", // 'full' | 'section1' | 'listeningBC' | 'section2' | 'section3'
    questions: [],
    currentIndex: 0,
    answers: {},
    flagged: {},
    checkedInstant: {},
    isReviewMode: false,
    participant: { id: "default", name: "Peserta TOEFL", targetScore: 550 },

    // Audio state
    activeTrackId: "partB",
    audioPlayedOnce: { partA: false, partB: false, partC: false },
    uploadedPartAUrl: null,
    uploadedPartAName: null,

    // Timer state
    initialDurationSeconds: 7200,
    timerSeconds: 7200,
    timerInterval: null,
    timerPaused: false,

    paletteOpen: true
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const views = {
    dashboard: $("#view-dashboard"),
    simulator: $("#view-simulator"),
    results: $("#view-results")
  };

  const els = {
    btnHome: $("#btn-home"),
    btnTheme: $("#btn-theme"),
    themeIcon: $("#theme-icon"),
    examHeaderInfo: $("#exam-header-info"),
    sessionLabel: $("#session-label"),
    timerDisplay: $("#timer-display"),
    timerText: $("#timer-text"),
    btnPauseTimer: $("#btn-pause-timer"),
    answeredCount: $("#answered-count"),
    totalCount: $("#total-count"),
    currentModeText: $("#current-mode-text"),
    autosaveBadge: $("#autosave-badge"),

    // Dashboard profile, resume & history
    resumeBanner: $("#resume-session-banner"),
    resumeTitle: $("#resume-title"),
    resumeMeta: $("#resume-meta"),
    btnResumeSession: $("#btn-resume-session"),
    btnDiscardSession: $("#btn-discard-session"),
    inputParticipantName: $("#input-participant-name"),
    inputTargetScore: $("#input-target-score"),
    btnSaveProfile: $("#btn-save-profile"),

    dbEngineLabel: $("#db-engine-label"),
    dbStatTotal: $("#db-stat-total"),
    dbStatBest: $("#db-stat-best"),
    dbStatAvg: $("#db-stat-avg"),
    dbStatStatus: $("#db-stat-status"),
    historyEmpty: $("#history-empty"),
    historyTableWrap: $("#history-table-wrap"),
    historyTbody: $("#history-tbody"),
    btnExportDb: $("#btn-export-db"),
    inputImportDb: $("#input-import-db"),
    btnClearDb: $("#btn-clear-db"),

    // Dashboard audio
    previewAudioEl: $("#preview-audio-el"),
    inputPartAAudio: $("#input-partA-audio"),
    inputPartAAudioInline: $("#input-partA-audio-inline"),
    partAAudioName: $("#partA-audio-name"),
    partAAudioDesc: $("#partA-audio-desc"),
    partAStatusIcon: $("#partA-status-icon"),
    partAAudioBox: $("#partA-audio-box"),

    // Simulator
    partTabs: $("#part-tabs"),
    btnTogglePalette: $("#btn-toggle-palette"),
    btnFinishTest: $("#btn-finish-test"),
    btnFinishTestSide: $("#btn-finish-test-side"),

    // Audio studio
    audioStudio: $("#audio-studio"),
    audioLiveDot: $("#audio-live-dot"),
    audioTrackTitle: $("#audio-track-title"),
    audioTrackSubtitle: $("#audio-track-subtitle"),
    trackSwitcher: $("#track-switcher"),
    btnSwitchPartA: $("#btn-switch-partA"),
    speedControls: $("#speed-controls"),
    btnToggleCues: $("#btn-toggle-cues"),
    btnPlayPause: $("#btn-play-pause"),
    btnRewind: $("#btn-rewind"),
    btnForward: $("#btn-forward"),
    visualizerBars: $("#visualizer-bars"),
    audioSeek: $("#audio-seek"),
    chapterMarkers: $("#chapter-markers"),
    audioCurrentTime: $("#audio-current-time"),
    audioDuration: $("#audio-duration"),
    audioChaptersBar: $("#audio-chapters-bar"),
    examAudioLockBanner: $("#exam-audio-lock-banner"),
    cuesDrawer: $("#cues-drawer"),
    cuesBody: $("#cues-body"),
    chkAutoFollow: $("#chk-auto-follow"),
    mainAudioEl: $("#main-audio-el"),

    // Workspace & Reading & Question
    workspaceLayout: $("#workspace-layout"),
    passagePane: $("#passage-pane"),
    passageBadge: $("#passage-badge"),
    passageTitle: $("#passage-title"),
    passageContent: $("#passage-content"),

    qNumberBadge: $("#q-number-badge"),
    qSectionTag: $("#q-section-tag"),
    btnPlayTalkAudio: $("#btn-play-talk-audio"),
    qTalkTime: $("#q-talk-time"),
    btnPlayQAudio: $("#btn-play-q-audio"),
    qAudioTime: $("#q-audio-time"),
    btnFlagQ: $("#btn-flag-q"),
    qDirectionBox: $("#q-direction-box"),
    qPrompt: $("#q-prompt"),
    optionsList: $("#options-list"),
    btnCheckInstant: $("#btn-check-instant"),
    explanationBox: $("#explanation-box"),
    btnPrevQ: $("#btn-prev-q"),
    btnNextQ: $("#btn-next-q"),
    qPositionIndicator: $("#q-position-indicator"),

    // Palette
    palettePane: $("#palette-pane"),
    btnClosePalette: $("#btn-close-palette"),
    paletteGrid: $("#palette-grid"),

    // Results
    resScoreLabel: $("#res-score-label"),
    resScaledScore: $("#res-scaled-score"),
    resScoreRange: $("#res-score-range"),
    resTitle: $("#res-title"),
    resSubtitle: $("#res-subtitle"),
    resCorrect: $("#res-correct"),
    resWrong: $("#res-wrong"),
    resUnanswered: $("#res-unanswered"),
    resAccuracy: $("#res-accuracy"),
    resBreakdownGrid: $("#res-breakdown-grid"),
    btnReviewAnswers: $("#btn-review-answers"),
    btnRetrySame: $("#btn-retry-same"),
    btnBackDashboard: $("#btn-back-dashboard"),

    toast: $("#toast")
  };

  // ==================== HELPERS ====================
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    if (h > 0) {
      return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function formatDateTime(ts) {
    try {
      return new Date(ts).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_) {
      return String(ts);
    }
  }

  function getScopeMeta(scope) {
    if (scope === "full") {
      return {
        questions: [...L.questions, ...S.questions, ...R.questions],
        seconds: 120 * 60,
        label: "Full TOEFL Practice (150 Soal)"
      };
    }
    if (scope === "section1") {
      return {
        questions: [...L.questions],
        seconds: 40 * 60,
        label: "Section 1: Listening (1–50)"
      };
    }
    if (scope === "listeningBC") {
      return {
        questions: L.questions.filter((q) => q.part === "partB" || q.part === "partC"),
        seconds: 20 * 60,
        label: "Listening Part B & C (31–50)"
      };
    }
    if (scope === "section2") {
      return {
        questions: [...S.questions],
        seconds: 25 * 60,
        label: "Section 2: Structure & Written (1–40)"
      };
    }
    return {
      questions: [...R.questions],
      seconds: 55 * 60,
      label: "Section 3: Reading (1–60)"
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3200);
  }

  let autosaveFadeTimer = null;
  function flashAutosaveIndicator() {
    if (!els.autosaveBadge) return;
    els.autosaveBadge.hidden = false;
    els.autosaveBadge.innerHTML = "&#128190; Tersimpan";
    clearTimeout(autosaveFadeTimer);
    autosaveFadeTimer = setTimeout(() => {
      els.autosaveBadge.innerHTML = "&#10003; Auto-Save";
    }, 1400);
  }

  function switchView(name) {
    Object.entries(views).forEach(([k, el]) => {
      el.hidden = k !== name;
      el.classList.toggle("active", k === name);
    });
    const inSim = name === "simulator";
    els.examHeaderInfo.hidden = !inSim;
    els.autosaveBadge.hidden = !inSim || state.isReviewMode;
  }

  function getTrackSrc(trackId) {
    if (trackId === "partA" && state.uploadedPartAUrl) {
      return state.uploadedPartAUrl;
    }
    const track = L.tracks[trackId];
    return track ? encodeURI(track.src) : "";
  }

  // ==================== DATABASE SYNC ====================
  let saveQueueTimer = null;
  function scheduleSaveActiveSession() {
    if (state.isReviewMode || views.simulator.hidden) return;
    clearTimeout(saveQueueTimer);
    saveQueueTimer = setTimeout(async () => {
      try {
        await DB.saveActiveSession({
          launchScope: state.launchScope,
          simMode: state.simMode,
          currentIndex: state.currentIndex,
          answers: state.answers,
          flagged: state.flagged,
          checkedInstant: state.checkedInstant,
          initialDurationSeconds: state.initialDurationSeconds,
          timerSeconds: state.timerSeconds,
          activeTrackId: state.activeTrackId,
          audioTime: els.mainAudioEl.currentTime || 0
        });
        flashAutosaveIndicator();
      } catch (_) {}
    }, 150);
  }

  async function refreshDashboardDatabaseUI() {
    try {
      els.dbEngineLabel.textContent = DB.getEngineName();
      els.dbStatStatus.textContent = `${DB.getEngineName()} Aktif`;

      const [profile, activeSession, attempts] = await Promise.all([
        DB.getProfile(),
        DB.getActiveSession(),
        DB.getAllAttempts()
      ]);

      state.participant = profile;
      els.inputParticipantName.value = profile.name;
      els.inputTargetScore.value = profile.targetScore;

      // Resume Banner
      if (activeSession && activeSession.launchScope) {
        const meta = getScopeMeta(activeSession.launchScope);
        const answered = Object.keys(activeSession.answers || {}).length;
        els.resumeBanner.hidden = false;
        els.resumeTitle.textContent = meta.label;
        els.resumeMeta.textContent = `${answered} dari ${meta.questions.length} soal terjawab • Sisa waktu ${formatTime(activeSession.timerSeconds)} • Diperbarui ${formatDateTime(activeSession.updatedAt)}`;
      } else {
        els.resumeBanner.hidden = true;
      }

      // Stats Strip
      els.dbStatTotal.textContent = attempts.length;
      if (attempts.length > 0) {
        const best = Math.max(...attempts.map((a) => a.scaledScore || 0));
        const avgAcc = Math.round(
          attempts.reduce((sum, a) => sum + (a.accuracy || 0), 0) / attempts.length
        );
        els.dbStatBest.textContent = best;
        els.dbStatAvg.textContent = `${avgAcc}%`;
      } else {
        els.dbStatBest.textContent = "-";
        els.dbStatAvg.textContent = "-";
      }

      // History Table
      if (attempts.length === 0) {
        els.historyEmpty.hidden = false;
        els.historyTableWrap.hidden = true;
      } else {
        els.historyEmpty.hidden = true;
        els.historyTableWrap.hidden = false;
        els.historyTbody.innerHTML = "";
        attempts.forEach((att) => {
          const tr = document.createElement("tr");
          tr.innerHTML = `
            <td>${formatDateTime(att.createdAt)}</td>
            <td><strong>${att.participantName || "Peserta TOEFL"}</strong></td>
            <td>${att.scopeLabel}</td>
            <td>${att.simMode === "exam" ? "Simulasi Ujian" : "Interaktif"}</td>
            <td><strong>${att.scaledScore}</strong> <small class="muted">(${att.correct}/${att.totalQuestions})</small></td>
            <td>${att.accuracy}%</td>
            <td class="history-actions-cell">
              <button class="btn-mini" data-review-attempt="${att.id}">Review</button>
              <button class="btn-mini" style="color:var(--red)" data-delete-attempt="${att.id}">Hapus</button>
            </td>
          `;
          els.historyTbody.appendChild(tr);
        });

        $$("[data-review-attempt]").forEach((btn) => {
          btn.addEventListener("click", () => openAttemptReview(btn.getAttribute("data-review-attempt")));
        });
        $$("[data-delete-attempt]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            await DB.deleteAttempt(btn.getAttribute("data-delete-attempt"));
            showToast("Riwayat simulasi dihapus dari database.");
            refreshDashboardDatabaseUI();
          });
        });
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function openAttemptReview(attemptId) {
    const att = await DB.getAttemptById(attemptId);
    if (!att) {
      showToast("Data riwayat tidak ditemukan.");
      return;
    }
    const meta = getScopeMeta(att.launchScope);
    state.launchScope = att.launchScope;
    state.simMode = att.simMode;
    state.questions = meta.questions;
    state.answers = { ...(att.answers || {}) };
    state.flagged = { ...(att.flagged || {}) };
    state.checkedInstant = {};
    state.isReviewMode = true;
    state.currentIndex = 0;

    els.sessionLabel.textContent = `Review • ${att.scopeLabel}`;
    els.totalCount.textContent = state.questions.length;
    updateAnsweredCounter();
    renderPartTabs();
    renderPalette();
    buildVisualizerBars();

    const firstQ = state.questions[0];
    if (firstQ.section === "section1") {
      const initialTrack =
        firstQ.part === "partA" && !state.uploadedPartAUrl ? "partB" : firstQ.part;
      loadTrack(initialTrack, false);
    }
    applyAudioLockUI();
    renderQuestion();
    switchView("simulator");
    showToast(`Membuka Review hasil tanggal ${formatDateTime(att.createdAt)}`);
  }

  // ==================== THEME ====================
  function initTheme() {
    const saved = localStorage.getItem("toefl_theme") || "light";
    applyTheme(saved);
    els.btnTheme.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("toefl_theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeIcon.innerHTML = theme === "dark" ? "&#9728;" : "&#9790;";
  }

  // ==================== DASHBOARD & UPLOAD ====================
  function handlePartAUpload(file) {
    if (!file) return;
    if (state.uploadedPartAUrl) URL.revokeObjectURL(state.uploadedPartAUrl);
    state.uploadedPartAUrl = URL.createObjectURL(file);
    state.uploadedPartAName = file.name;

    L.tracks.partA.title = file.name;
    L.tracks.partA.subtitle = "Section 1 • Part A: Short Dialogues (Soal 1–30)";
    L.tracks.partA.hasDedicatedFile = true;

    els.partAAudioName.textContent = file.name;
    els.partAAudioDesc.textContent = `Audio Part A siap diputar (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
    els.partAStatusIcon.innerHTML = "&#9989;";
    els.partAAudioBox.classList.remove("optional");
    els.partAAudioBox.classList.add("ready");
    els.btnSwitchPartA.hidden = false;

    if (!views.dashboard.hidden) {
      els.previewAudioEl.hidden = false;
      els.previewAudioEl.src = state.uploadedPartAUrl;
      els.previewAudioEl.play().catch(() => {});
    } else if (state.questions[state.currentIndex]?.section === "section1") {
      loadTrack("partA", true);
    }
    showToast(`File audio "${file.name}" berhasil dimuat untuk Part A.`);
  }

  function initDashboard() {
    $$("input[name='sim-mode']").forEach((radio) => {
      radio.addEventListener("change", () => {
        state.simMode = radio.value;
        els.currentModeText.textContent =
          state.simMode === "exam" ? "Mode Simulasi Ujian" : "Mode Interaktif";
      });
    });

    $$("[data-launch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startSimulation(btn.getAttribute("data-launch"));
      });
    });

    $$("[data-preview-audio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const trackId = btn.getAttribute("data-preview-audio");
        const track = L.tracks[trackId];
        if (!track) return;
        els.previewAudioEl.hidden = false;
        els.previewAudioEl.src = getTrackSrc(trackId);
        els.previewAudioEl.play().catch(() => {
          showToast("Klik Play pada pemutar di bawah untuk mendengarkan.");
        });
        showToast(`Memutar pratinjau ${track.title}`);
      });
    });

    els.inputPartAAudio.addEventListener("change", (e) => handlePartAUpload(e.target.files[0]));
    els.inputPartAAudioInline.addEventListener("change", (e) => handlePartAUpload(e.target.files[0]));

    // Profile Save
    els.btnSaveProfile.addEventListener("click", async () => {
      const saved = await DB.saveProfile({
        name: els.inputParticipantName.value,
        targetScore: els.inputTargetScore.value
      });
      state.participant = saved;
      showToast(`Profil "${saved.name}" tersimpan ke database.`);
    });

    // Resume / Discard Active Session
    els.btnResumeSession.addEventListener("click", async () => {
      const session = await DB.getActiveSession();
      if (!session) return;
      resumeSavedSession(session);
    });

    els.btnDiscardSession.addEventListener("click", async () => {
      await DB.clearActiveSession();
      showToast("Sesi tersimpan dihapus.");
      refreshDashboardDatabaseUI();
    });

    // Export / Import / Clear Database
    els.btnExportDb.addEventListener("click", async () => {
      const data = await DB.exportAll();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `toefl-database-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Backup database berhasil diunduh (.json).");
    });

    els.inputImportDb.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const payload = JSON.parse(text);
        await DB.importAll(payload);
        await refreshDashboardDatabaseUI();
        showToast("Backup database berhasil diimpor.");
      } catch (err) {
        showToast("Gagal mengimpor file backup: format tidak valid.");
      }
      e.target.value = "";
    });

    els.btnClearDb.addEventListener("click", async () => {
      if (!confirm("Hapus seluruh data profil, sesi tersimpan, dan riwayat skor dari database?")) {
        return;
      }
      await DB.clearAllDatabase();
      await refreshDashboardDatabaseUI();
      showToast("Database berhasil direset.");
    });

    els.btnHome.addEventListener("click", async () => {
      if (!views.simulator.hidden && !state.isReviewMode) {
        scheduleSaveActiveSession();
      }
      stopAudio();
      stopTimer();
      els.previewAudioEl.pause();
      switchView("dashboard");
      await refreshDashboardDatabaseUI();
    });
  }

  // ==================== START / RESUME SIMULATION ====================
  function startSimulation(scope) {
    els.previewAudioEl.pause();

    const meta = getScopeMeta(scope);
    state.launchScope = scope;
    state.simMode = $("input[name='sim-mode']:checked")?.value || "interactive";
    state.questions = meta.questions;
    state.initialDurationSeconds = meta.seconds;
    state.timerSeconds = meta.seconds;
    state.answers = {};
    state.flagged = {};
    state.checkedInstant = {};
    state.isReviewMode = false;
    state.currentIndex = 0;
    state.audioPlayedOnce = { partA: false, partB: false, partC: false };

    els.sessionLabel.textContent = meta.label;
    els.currentModeText.textContent =
      state.simMode === "exam" ? "Mode Simulasi Ujian" : "Mode Interaktif";
    els.totalCount.textContent = state.questions.length;
    updateAnsweredCounter();

    renderPartTabs();
    renderPalette();
    buildVisualizerBars();

    const firstQ = state.questions[0];
    if (firstQ.section === "section1") {
      const initialTrack =
        firstQ.part === "partA" && !state.uploadedPartAUrl ? "partB" : firstQ.part;
      loadTrack(initialTrack, false);
    }

    renderQuestion();
    switchView("simulator");
    startTimer();
    scheduleSaveActiveSession();
  }

  function resumeSavedSession(session) {
    const meta = getScopeMeta(session.launchScope);
    state.launchScope = session.launchScope;
    state.simMode = session.simMode || "interactive";
    state.questions = meta.questions;
    state.initialDurationSeconds = session.initialDurationSeconds || meta.seconds;
    state.timerSeconds = session.timerSeconds || meta.seconds;
    state.answers = { ...(session.answers || {}) };
    state.flagged = { ...(session.flagged || {}) };
    state.checkedInstant = { ...(session.checkedInstant || {}) };
    state.isReviewMode = false;
    state.currentIndex = Math.min(session.currentIndex || 0, state.questions.length - 1);
    state.audioPlayedOnce = { partA: false, partB: false, partC: false };

    els.sessionLabel.textContent = meta.label;
    els.currentModeText.textContent =
      state.simMode === "exam" ? "Mode Simulasi Ujian" : "Mode Interaktif";
    els.totalCount.textContent = state.questions.length;
    updateAnsweredCounter();

    renderPartTabs();
    renderPalette();
    buildVisualizerBars();

    const curQ = state.questions[state.currentIndex];
    if (curQ && curQ.section === "section1") {
      const trackId = session.activeTrackId || (curQ.part === "partA" && !state.uploadedPartAUrl ? "partB" : curQ.part);
      loadTrack(trackId, false, session.audioTime || 0);
    }

    renderQuestion();
    switchView("simulator");
    startTimer();
    showToast("Sesi simulasi dilanjutkan dari penyimpanan database.");
  }

  // ==================== PART / SECTION TABS ====================
  function renderPartTabs() {
    els.partTabs.innerHTML = "";
    const groups = [];
    const seen = new Set();

    state.questions.forEach((q) => {
      const key = `${q.section}:${q.part}`;
      if (!seen.has(key)) {
        seen.add(key);
        let label = q.partLabel;
        if (key === "section1:partA") label = "S1 • Part A (1–30)";
        else if (key === "section1:partB") label = "S1 • Part B (31–37)";
        else if (key === "section1:partC") label = "S1 • Part C (38–50)";
        else if (key === "section2:structure") label = "S2 • Structure (1–15)";
        else if (key === "section2:written") label = "S2 • Written Exp (16–40)";
        else if (key === "section3:reading") label = "S3 • Reading (1–60)";
        groups.push({ key, label, section: q.section, part: q.part });
      }
    });

    groups.forEach((g) => {
      const btn = document.createElement("button");
      btn.className = "part-tab";
      btn.dataset.groupKey = g.key;
      btn.textContent = g.label;
      btn.addEventListener("click", () => {
        const idx = state.questions.findIndex((q) => `${q.section}:${q.part}` === g.key);
        if (idx >= 0) {
          state.currentIndex = idx;
          if (g.section === "section1") {
            const targetTrack = g.part === "partA" && !state.uploadedPartAUrl ? state.activeTrackId : g.part;
            if (targetTrack && state.activeTrackId !== targetTrack) {
              loadTrack(targetTrack, false);
            }
          }
          renderQuestion();
          scheduleSaveActiveSession();
        }
      });
      els.partTabs.appendChild(btn);
    });
    updatePartTabsActive();
  }

  function updatePartTabsActive() {
    const q = state.questions[state.currentIndex];
    if (!q) return;
    const key = `${q.section}:${q.part}`;
    $$(".part-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.groupKey === key);
    });
  }

  // ==================== AUDIO STUDIO ENGINE ====================
  const BAR_COUNT = 38;
  const barHeights = Array.from({ length: BAR_COUNT }, (_, i) =>
    24 + Math.round(Math.abs(Math.sin(i * 0.65) * 52 + Math.cos(i * 1.1) * 18))
  );

  function buildVisualizerBars() {
    els.visualizerBars.innerHTML = "";
    barHeights.forEach((h) => {
      const bar = document.createElement("div");
      bar.className = "vis-bar";
      bar.style.height = `${h}%`;
      els.visualizerBars.appendChild(bar);
    });
  }

  let visAnimFrame = null;
  function updateVisualizer() {
    const audio = els.mainAudioEl;
    const dur = audio.duration || L.tracks[state.activeTrackId]?.durationHint || 1;
    const progress = audio.currentTime / dur;
    const bars = $$(".vis-bar");
    const isPlaying = !audio.paused && !audio.ended;

    bars.forEach((bar, i) => {
      bar.classList.toggle("passed", i / bars.length <= progress);
      if (isPlaying) {
        const jitter = Math.sin(Date.now() / 130 + i * 0.8) * 18;
        bar.style.height = `${Math.max(15, Math.min(95, barHeights[i] + jitter))}%`;
      } else {
        bar.style.height = `${barHeights[i]}%`;
      }
    });

    if (isPlaying) {
      visAnimFrame = requestAnimationFrame(updateVisualizer);
    }
  }

  function loadTrack(trackId, autoPlay = false, jumpToSec = null) {
    const track = L.tracks[trackId];
    if (!track) return;

    const targetSrc = getTrackSrc(trackId);
    const changed = state.activeTrackId !== trackId || !els.mainAudioEl.src;
    state.activeTrackId = trackId;

    els.audioTrackTitle.textContent = track.title;
    els.audioTrackSubtitle.textContent = track.subtitle;

    $$("#track-switcher .speed-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.switchTrack === trackId);
    });

    if (changed || els.mainAudioEl.getAttribute("data-track-id") !== trackId) {
      els.mainAudioEl.pause();
      els.mainAudioEl.setAttribute("data-track-id", trackId);
      els.mainAudioEl.src = targetSrc;
      els.mainAudioEl.playbackRate = getActiveSpeed();
      els.btnPlayPause.innerHTML = "&#9654;";
      els.audioLiveDot.classList.remove("playing");
      els.audioCurrentTime.textContent = "00:00";
      els.audioDuration.textContent = formatTime(track.durationHint);
      els.audioSeek.value = 0;
    }

    renderChapters(track);
    renderCues(track);
    applyAudioLockUI();

    const performSeekAndPlay = () => {
      if (jumpToSec !== null) {
        els.mainAudioEl.currentTime = jumpToSec;
      }
      if (autoPlay) playMainAudio();
    };

    if (changed && jumpToSec !== null) {
      els.mainAudioEl.addEventListener("loadedmetadata", performSeekAndPlay, { once: true });
    } else {
      performSeekAndPlay();
    }
  }

  function getActiveSpeed() {
    const active = els.speedControls.querySelector(".speed-btn.active");
    return active ? parseFloat(active.dataset.speed) : 1;
  }

  function applyAudioLockUI() {
    const isExamLocked = state.simMode === "exam" && !state.isReviewMode;
    els.examAudioLockBanner.hidden = !isExamLocked;
    els.btnRewind.disabled = isExamLocked;
    els.btnForward.disabled = isExamLocked;
    els.audioSeek.disabled = isExamLocked;
    els.btnToggleCues.hidden = isExamLocked;
    els.speedControls.hidden = isExamLocked;
    if (isExamLocked) els.cuesDrawer.hidden = true;
    $$(".chapter-pill").forEach((p) => {
      p.disabled = isExamLocked;
    });
  }

  function playMainAudio() {
    const isExamLocked = state.simMode === "exam" && !state.isReviewMode;
    if (
      isExamLocked &&
      state.audioPlayedOnce[state.activeTrackId] &&
      (els.mainAudioEl.ended || els.mainAudioEl.currentTime === 0)
    ) {
      showToast("Mode Ujian: Audio untuk bagian ini hanya dapat diputar satu kali.");
      return;
    }

    els.mainAudioEl
      .play()
      .then(() => {
        if (isExamLocked) state.audioPlayedOnce[state.activeTrackId] = true;
      })
      .catch(() => {
        showToast("Klik tombol Play untuk memutar audio.");
      });
  }

  function stopAudio() {
    els.mainAudioEl.pause();
    cancelAnimationFrame(visAnimFrame);
    els.audioLiveDot.classList.remove("playing");
    els.btnPlayPause.innerHTML = "&#9654;";
  }

  function jumpToTrackAndTime(trackId, sec) {
    if (state.simMode === "exam" && !state.isReviewMode) {
      showToast("Mode Ujian: Lompat waktu audio dinonaktifkan.");
      return;
    }
    if (state.activeTrackId !== trackId) {
      loadTrack(trackId, true, sec);
    } else {
      els.mainAudioEl.currentTime = sec;
      playMainAudio();
    }
  }

  function renderChapters(track) {
    els.audioChaptersBar.innerHTML = "";
    els.chapterMarkers.innerHTML = "";
    const totalDur = els.mainAudioEl.duration || track.durationHint || 1;

    if (!track.chapters.length) {
      const info = document.createElement("span");
      info.className = "muted";
      info.style.fontSize = "0.78rem";
      info.textContent =
        "Gunakan pemilih 'Audio 12' / 'Audio 13' di atas untuk memutar file MP3 yang tersedia, atau muat MP3 Part A (No.11) dari perangkat.";
      els.audioChaptersBar.appendChild(info);
      return;
    }

    track.chapters.forEach((ch) => {
      const btn = document.createElement("button");
      btn.className = "chapter-pill";
      btn.dataset.time = ch.time;
      btn.textContent = `${ch.label} (${formatTime(ch.time)})`;
      btn.addEventListener("click", () => {
        if (ch.qNum) {
          const qIdx = state.questions.findIndex(
            (q) => q.section === "section1" && q.number === ch.qNum
          );
          if (qIdx >= 0) {
            state.currentIndex = qIdx;
            renderQuestion();
          }
        }
        jumpToTrackAndTime(track.id, ch.time);
      });
      els.audioChaptersBar.appendChild(btn);

      const tick = document.createElement("div");
      tick.className = "chapter-tick";
      tick.style.left = `${Math.min(99, (ch.time / totalDur) * 100)}%`;
      tick.title = ch.label;
      els.chapterMarkers.appendChild(tick);
    });
  }

  function renderCues(track) {
    els.cuesBody.innerHTML = "";
    track.cues.forEach((cue, idx) => {
      const div = document.createElement("div");
      div.className = "tr-line";
      div.dataset.idx = idx;
      div.dataset.start = cue.time;
      div.dataset.end = cue.end;
      div.innerHTML = `
        <span class="tr-time">${formatTime(cue.time)}</span>
        <div><span class="tr-speaker">${cue.speaker}:</span><span>${cue.text}</span></div>
      `;
      div.addEventListener("click", () => {
        if (cue.qNum) {
          const qIdx = state.questions.findIndex(
            (q) => q.section === "section1" && q.number === cue.qNum
          );
          if (qIdx >= 0) {
            state.currentIndex = qIdx;
            renderQuestion();
          }
        }
        jumpToTrackAndTime(track.id, cue.time);
      });
      els.cuesBody.appendChild(div);
    });
  }

  function initAudioEvents() {
    const audio = els.mainAudioEl;

    $$("#track-switcher .speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const trackId = btn.dataset.switchTrack;
        if (trackId === "partA" && !state.uploadedPartAUrl) {
          showToast("Pilih file MP3 Part A terlebih dahulu.");
          return;
        }
        loadTrack(trackId, false);
      });
    });

    els.btnPlayPause.addEventListener("click", () => {
      if (audio.paused) {
        playMainAudio();
      } else {
        if (state.simMode === "exam" && !state.isReviewMode) {
          showToast("Mode Ujian: Audio tidak dapat dijeda saat sedang berjalan.");
          return;
        }
        audio.pause();
      }
    });

    els.btnRewind.addEventListener("click", () => {
      if (state.simMode === "exam" && !state.isReviewMode) return;
      audio.currentTime = Math.max(0, audio.currentTime - 5);
    });

    els.btnForward.addEventListener("click", () => {
      if (state.simMode === "exam" && !state.isReviewMode) return;
      const dur = audio.duration || L.tracks[state.activeTrackId]?.durationHint || 0;
      audio.currentTime = Math.min(dur, audio.currentTime + 5);
    });

    els.audioSeek.addEventListener("input", () => {
      if (state.simMode === "exam" && !state.isReviewMode) return;
      const dur = audio.duration || L.tracks[state.activeTrackId]?.durationHint || 1;
      audio.currentTime = (parseFloat(els.audioSeek.value) / 100) * dur;
    });

    $$("#speed-controls .speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.simMode === "exam" && !state.isReviewMode) return;
        $$("#speed-controls .speed-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        audio.playbackRate = parseFloat(btn.dataset.speed);
      });
    });

    els.btnToggleCues.addEventListener("click", () => {
      if (state.simMode === "exam" && !state.isReviewMode) return;
      els.cuesDrawer.hidden = !els.cuesDrawer.hidden;
    });

    audio.addEventListener("play", () => {
      els.btnPlayPause.innerHTML = "&#10074;&#10074;";
      els.audioLiveDot.classList.add("playing");
      updateVisualizer();
    });

    audio.addEventListener("pause", () => {
      els.btnPlayPause.innerHTML = "&#9654;";
      els.audioLiveDot.classList.remove("playing");
      cancelAnimationFrame(visAnimFrame);
      updateVisualizer();
    });

    audio.addEventListener("loadedmetadata", () => {
      els.audioDuration.textContent = formatTime(audio.duration);
      const track = L.tracks[state.activeTrackId];
      if (track) renderChapters(track);
    });

    audio.addEventListener("timeupdate", () => {
      const track = L.tracks[state.activeTrackId];
      if (!track) return;
      const dur = audio.duration || track.durationHint || 1;
      const now = audio.currentTime;

      els.audioCurrentTime.textContent = formatTime(now);
      els.audioSeek.value = (now / dur) * 100;
      updateVisualizer();

      const pills = $$("#audio-chapters-bar .chapter-pill");
      let activePill = null;
      pills.forEach((p) => {
        p.classList.remove("active");
        if (now >= parseFloat(p.dataset.time)) activePill = p;
      });
      if (activePill) activePill.classList.add("active");

      let activeCueQNum = null;
      $$("#cues-body .tr-line").forEach((line) => {
        const s = parseFloat(line.dataset.start);
        const e = parseFloat(line.dataset.end);
        const isNow = now >= s && now < e;
        line.classList.toggle("active", isNow);
        if (isNow) {
          const cueObj = track.cues[parseInt(line.dataset.idx, 10)];
          if (cueObj && cueObj.qNum) activeCueQNum = cueObj.qNum;
          if (!els.cuesDrawer.hidden && els.chkAutoFollow.checked) {
            line.scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
        }
      });

      if (
        els.chkAutoFollow.checked &&
        state.simMode === "interactive" &&
        !state.isReviewMode &&
        activeCueQNum
      ) {
        const currentQ = state.questions[state.currentIndex];
        if (currentQ && (currentQ.section !== "section1" || currentQ.number !== activeCueQNum)) {
          const targetIdx = state.questions.findIndex(
            (q) => q.section === "section1" && q.number === activeCueQNum
          );
          if (targetIdx >= 0) {
            state.currentIndex = targetIdx;
            renderQuestion();
          }
        }
      }
    });

    audio.addEventListener("ended", () => {
      els.btnPlayPause.innerHTML = "&#9654;";
      els.audioLiveDot.classList.remove("playing");
      cancelAnimationFrame(visAnimFrame);

      if (state.activeTrackId === "partB") {
        const hasPartC = state.questions.some((q) => q.section === "section1" && q.part === "partC");
        if (hasPartC) {
          showToast("Audio No.12 selesai! Beralih ke Audio No.13 (Part C).");
          const firstPartC = state.questions.findIndex(
            (q) => q.section === "section1" && q.part === "partC"
          );
          if (firstPartC >= 0) {
            state.currentIndex = firstPartC;
            renderQuestion();
            loadTrack("partC", state.simMode === "exam");
          }
        }
      }
    });
  }

  // ==================== QUESTION & PASSAGE RENDERING ====================
  function renderReadingPassage(passageId) {
    const p = R.passages[passageId];
    if (!p) return;
    els.passageBadge.textContent = p.badge;
    els.passageTitle.textContent = p.title;

    let html = p.paragraphs.map((para) => `<p>${para}</p>`).join("");
    if (p.table) {
      const ths = p.table.headers.map((h) => `<th>${h}</th>`).join("");
      const trs = p.table.rows
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
        .join("");
      html += `<table class="passage-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
    }
    els.passageContent.innerHTML = html;
    els.passagePane.scrollTop = 0;
  }

  function renderQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    updatePartTabsActive();

    const isListening = q.section === "section1";
    els.audioStudio.hidden = !isListening;
    if (!isListening) {
      stopAudio();
    } else if (
      (q.part === "partB" || q.part === "partC") &&
      state.activeTrackId !== q.part &&
      (state.simMode === "interactive" || state.isReviewMode)
    ) {
      loadTrack(q.part, false);
    }

    const isReading = q.section === "section3";
    els.passagePane.hidden = !isReading;
    els.workspaceLayout.classList.toggle("with-passage", isReading);
    if (isReading) {
      renderReadingPassage(q.passageId);
    }

    els.qNumberBadge.textContent = `Soal #${q.number}`;
    els.qSectionTag.textContent = q.talkGroup ? `${q.partLabel} • ${q.talkGroup}` : q.partLabel;

    if (q.section === "section1") {
      els.qDirectionBox.textContent = L.tracks[q.part].directions;
    } else if (q.section === "section2") {
      els.qDirectionBox.textContent =
        q.part === "structure" ? S.directionsPart1 : S.directionsPart2;
    } else {
      els.qDirectionBox.textContent = R.directions;
    }

    const canJump =
      isListening &&
      typeof q.audioTime === "number" &&
      (state.simMode === "interactive" || state.isReviewMode);
    els.btnPlayTalkAudio.hidden = !canJump;
    els.btnPlayQAudio.hidden = !canJump;
    if (canJump) {
      els.qTalkTime.textContent = formatTime(q.talkTime);
      els.qAudioTime.textContent = formatTime(q.audioTime);
    }

    const isFlagged = !!state.flagged[q.id];
    els.btnFlagQ.classList.toggle("flagged", isFlagged);
    els.btnFlagQ.innerHTML = isFlagged ? "&#9873; Ditandai" : "&#9873; Tandai";

    if (q.promptHtml) {
      els.qPrompt.innerHTML = q.promptHtml;
    } else {
      els.qPrompt.innerHTML = q.prompt.replace(/\n/g, "<br/>");
    }

    els.optionsList.innerHTML = "";
    const chosen = state.answers[q.id];
    const showCorrection = state.isReviewMode || !!state.checkedInstant[q.id];

    Object.entries(q.options).forEach(([letter, text]) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      if (chosen === letter) btn.classList.add("selected");

      if (showCorrection) {
        if (letter === q.answer) btn.classList.add("correct");
        else if (chosen === letter && chosen !== q.answer) btn.classList.add("wrong");
      }

      btn.disabled = state.isReviewMode;
      btn.innerHTML = `<span class="opt-letter">${letter}</span><span>${text}</span>`;
      btn.addEventListener("click", () => selectAnswer(q.id, letter));
      els.optionsList.appendChild(btn);
    });

    els.btnCheckInstant.hidden = state.simMode === "exam" || state.isReviewMode;

    if (showCorrection) {
      const isRight = chosen === q.answer;
      els.explanationBox.hidden = false;
      els.explanationBox.className = `explanation-box ${
        chosen ? (isRight ? "is-correct" : "is-wrong") : ""
      }`;
      const statusText = !chosen
        ? `Belum dijawab. Kunci Jawaban: <strong>${q.answer}</strong>`
        : isRight
        ? `&#9989; <strong>Benar!</strong> Jawaban Anda: <strong>${chosen}</strong>`
        : `&#10060; <strong>Kurang tepat.</strong> Jawaban Anda: <strong>${chosen}</strong> &bull; Kunci: <strong>${q.answer}</strong>`;
      els.explanationBox.innerHTML = `
        <div style="margin-bottom:0.35rem">${statusText}</div>
        <div><strong>Pembahasan:</strong> ${q.explanation}</div>
      `;
    } else {
      els.explanationBox.hidden = true;
    }

    els.btnPrevQ.disabled = state.currentIndex === 0;
    els.btnNextQ.textContent =
      state.currentIndex === state.questions.length - 1 ? "Selesai →" : "Berikutnya →";
    els.qPositionIndicator.textContent = `${state.currentIndex + 1} dari ${state.questions.length}`;

    updatePaletteHighlights();
  }

  function selectAnswer(qId, letter) {
    if (state.isReviewMode) return;
    state.answers[qId] = letter;
    updateAnsweredCounter();
    renderQuestion();
    scheduleSaveActiveSession();
  }

  function updateAnsweredCounter() {
    const count = state.questions.filter((q) => !!state.answers[q.id]).length;
    els.answeredCount.textContent = count;
  }

  // ==================== PALETTE ====================
  function renderPalette() {
    els.paletteGrid.innerHTML = "";
    state.questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "pal-btn";
      const prefix =
        state.launchScope === "full"
          ? q.section === "section1"
            ? "L"
            : q.section === "section2"
            ? "S"
            : "R"
          : "";
      btn.textContent = `${prefix}${q.number}`;
      btn.title = `${q.partLabel} - Soal #${q.number}`;
      btn.dataset.idx = idx;
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
        scheduleSaveActiveSession();
      });
      els.paletteGrid.appendChild(btn);
    });
    updatePaletteHighlights();
  }

  function updatePaletteHighlights() {
    $$("#palette-grid .pal-btn").forEach((btn) => {
      const idx = parseInt(btn.dataset.idx, 10);
      const q = state.questions[idx];
      btn.className = "pal-btn";
      if (idx === state.currentIndex) btn.classList.add("current");
      if (state.flagged[q.id]) btn.classList.add("flagged");

      if (state.isReviewMode) {
        if (state.answers[q.id] === q.answer) btn.classList.add("rev-correct");
        else btn.classList.add("rev-wrong");
      } else if (state.answers[q.id]) {
        btn.classList.add("answered");
      }
    });
  }

  // ==================== TIMER ====================
  function startTimer() {
    stopTimer();
    state.timerPaused = false;
    els.btnPauseTimer.hidden = state.simMode === "exam";
    els.btnPauseTimer.innerHTML = "&#10074;&#10074;";
    renderTimer();

    state.timerInterval = setInterval(() => {
      if (state.timerPaused || state.isReviewMode) return;
      state.timerSeconds -= 1;
      if (state.timerSeconds <= 0) {
        state.timerSeconds = 0;
        renderTimer();
        stopTimer();
        showToast("Waktu habis! Simulasi diselesaikan otomatis.");
        finishSimulation();
        return;
      }
      renderTimer();
      if (state.timerSeconds % 5 === 0) {
        scheduleSaveActiveSession();
      }
    }, 1000);
  }

  function stopTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  function renderTimer() {
    els.timerText.textContent = formatTime(state.timerSeconds);
    els.timerDisplay.classList.toggle("warning", state.timerSeconds <= 120);
  }

  // ==================== FINISH & SAVE TO DATABASE ====================
  async function finishSimulation() {
    stopAudio();
    stopTimer();

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    const groups = {
      "section1:partA": { label: "Section 1 • Part A (1–30)", total: 0, correct: 0 },
      "section1:partB": { label: "Section 1 • Part B (31–37)", total: 0, correct: 0 },
      "section1:partC": { label: "Section 1 • Part C (38–50)", total: 0, correct: 0 },
      "section2:structure": { label: "Section 2 • Structure (1–15)", total: 0, correct: 0 },
      "section2:written": { label: "Section 2 • Written Exp (16–40)", total: 0, correct: 0 },
      "section3:reading": { label: "Section 3 • Reading (1–60)", total: 0, correct: 0 }
    };

    const secTotals = {
      section1: { total: 0, correct: 0 },
      section2: { total: 0, correct: 0 },
      section3: { total: 0, correct: 0 }
    };

    state.questions.forEach((q) => {
      const gKey = `${q.section}:${q.part}`;
      if (groups[gKey]) groups[gKey].total += 1;
      secTotals[q.section].total += 1;

      const ans = state.answers[q.id];
      if (!ans) {
        unanswered += 1;
      } else if (ans === q.answer) {
        correct += 1;
        if (groups[gKey]) groups[gKey].correct += 1;
        secTotals[q.section].correct += 1;
      } else {
        wrong += 1;
      }
    });

    const total = state.questions.length;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;

    let scaledScore = 0;
    let scoreLabel = "";
    let scoreRange = "";

    if (state.launchScope === "full") {
      const s1Scaled = 31 + (secTotals.section1.correct / secTotals.section1.total) * 37;
      const s2Scaled = 31 + (secTotals.section2.correct / secTotals.section2.total) * 37;
      const s3Scaled = 31 + (secTotals.section3.correct / secTotals.section3.total) * 36;
      scaledScore = Math.round(((s1Scaled + s2Scaled + s3Scaled) * 10) / 3);
      scoreLabel = "Estimasi TOEFL ITP";
      scoreRange = "Skala 310–677";
    } else {
      scaledScore = Math.round(31 + (correct / total) * 37);
      scoreLabel = "Skor Section";
      scoreRange = "Estimasi Skala 31–68";
    }

    els.resScoreLabel.textContent = scoreLabel;
    els.resScaledScore.textContent = scaledScore;
    els.resScoreRange.textContent = scoreRange;
    els.resCorrect.textContent = correct;
    els.resWrong.textContent = wrong;
    els.resUnanswered.textContent = unanswered;
    els.resAccuracy.textContent = `${accuracy}%`;

    els.resBreakdownGrid.innerHTML = "";
    const activeBreakdown = Object.values(groups).filter((g) => g.total > 0);
    activeBreakdown.forEach((g) => {
      const pct = Math.round((g.correct / g.total) * 100);
      const card = document.createElement("div");
      card.className = "breakdown-card";
      card.innerHTML = `
        <h4>${g.label}</h4>
        <div class="muted">${g.correct} dari ${g.total} soal benar (${pct}%)</div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
      `;
      els.resBreakdownGrid.appendChild(card);
    });

    // Save attempt to Database & clear active session
    try {
      const meta = getScopeMeta(state.launchScope);
      await DB.saveAttempt({
        participantName: state.participant?.name || "Peserta TOEFL",
        launchScope: state.launchScope,
        scopeLabel: meta.label,
        simMode: state.simMode,
        scaledScore,
        scoreLabel,
        totalQuestions: total,
        correct,
        wrong,
        unanswered,
        accuracy,
        durationUsedSeconds: Math.max(0, state.initialDurationSeconds - state.timerSeconds),
        breakdown: activeBreakdown,
        answers: { ...state.answers },
        flagged: { ...state.flagged }
      });
      await DB.clearActiveSession();
      showToast("Hasil simulasi berhasil disimpan ke database.");
      refreshDashboardDatabaseUI();
    } catch (err) {
      console.error("Failed saving attempt:", err);
    }

    switchView("results");
  }

  // ==================== WIRE WORKSPACE CONTROLS ====================
  function initWorkspaceControls() {
    els.btnPlayTalkAudio.addEventListener("click", () => {
      const q = state.questions[state.currentIndex];
      if (q && typeof q.talkTime === "number") jumpToTrackAndTime(q.part, q.talkTime);
    });

    els.btnPlayQAudio.addEventListener("click", () => {
      const q = state.questions[state.currentIndex];
      if (q && typeof q.audioTime === "number") jumpToTrackAndTime(q.part, q.audioTime);
    });

    els.btnFlagQ.addEventListener("click", () => {
      const q = state.questions[state.currentIndex];
      if (!q) return;
      state.flagged[q.id] = !state.flagged[q.id];
      renderQuestion();
      scheduleSaveActiveSession();
    });

    els.btnCheckInstant.addEventListener("click", () => {
      const q = state.questions[state.currentIndex];
      if (!q) return;
      state.checkedInstant[q.id] = true;
      renderQuestion();
      scheduleSaveActiveSession();
    });

    els.btnPrevQ.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuestion();
        scheduleSaveActiveSession();
      }
    });

    els.btnNextQ.addEventListener("click", () => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
        scheduleSaveActiveSession();
      } else {
        finishSimulation();
      }
    });

    els.btnTogglePalette.addEventListener("click", () => {
      state.paletteOpen = !state.paletteOpen;
      els.palettePane.hidden = !state.paletteOpen;
      els.workspaceLayout.classList.toggle("palette-hidden", !state.paletteOpen);
    });

    els.btnClosePalette.addEventListener("click", () => {
      state.paletteOpen = false;
      els.palettePane.hidden = true;
      els.workspaceLayout.classList.add("palette-hidden");
    });

    els.btnPauseTimer.addEventListener("click", () => {
      state.timerPaused = !state.timerPaused;
      els.btnPauseTimer.innerHTML = state.timerPaused ? "&#9654;" : "&#10074;&#10074;";
      showToast(state.timerPaused ? "Timer dijeda" : "Timer dilanjutkan");
    });

    const handleFinishClick = () => {
      if (state.isReviewMode) {
        switchView("results");
        return;
      }
      const unanswered = state.questions.filter((q) => !state.answers[q.id]).length;
      if (unanswered > 0 && state.simMode === "exam") {
        if (!confirm(`Masih ada ${unanswered} soal belum dijawab. Selesaikan simulasi sekarang?`)) {
          return;
        }
      }
      finishSimulation();
    };

    els.btnFinishTest.addEventListener("click", handleFinishClick);
    els.btnFinishTestSide.addEventListener("click", handleFinishClick);

    els.btnReviewAnswers.addEventListener("click", () => {
      state.isReviewMode = true;
      state.currentIndex = 0;
      applyAudioLockUI();
      renderQuestion();
      switchView("simulator");
      showToast("Mode Review aktif: Anda dapat melihat pembahasan & kunci jawaban.");
    });

    els.btnRetrySame.addEventListener("click", () => startSimulation(state.launchScope));
    els.btnBackDashboard.addEventListener("click", async () => {
      switchView("dashboard");
      await refreshDashboardDatabaseUI();
    });

    document.addEventListener("keydown", (e) => {
      if (views.simulator.hidden || e.target.tagName === "INPUT") return;
      if (e.key === "ArrowRight") els.btnNextQ.click();
      else if (e.key === "ArrowLeft") els.btnPrevQ.click();
      else if (["a", "b", "c", "d", "A", "B", "C", "D"].includes(e.key)) {
        const q = state.questions[state.currentIndex];
        if (q) selectAnswer(q.id, e.key.toUpperCase());
      }
    });
  }

  // ==================== BOOT ====================
  async function boot() {
    initTheme();
    initDashboard();
    initAudioEvents();
    initWorkspaceControls();
    await DB.init();
    await refreshDashboardDatabaseUI();
  }

  boot();
})();
