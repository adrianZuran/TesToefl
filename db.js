// Database Layer: MySQL REST API with automatic IndexedDB / localStorage fallback
// Stores: profile, activeSession, attempts

window.TOEFL_DB = (() => {
  const DB_NAME = "ToeflSimulatorDB";
  const DB_VERSION = 1;
  const LS_FALLBACK_KEY = "toefl_simulator_db_fallback";

  let dbInstance = null;
  let useFallback = false;
  let useRemote = false;

  async function apiRequest(path, options = {}) {
    const res = await fetch(path, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      let message = `HTTP ${res.status}`;
      try {
        const body = await res.json();
        if (body && body.error) message = body.error;
      } catch (_) {}
      throw new Error(message);
    }
    return res.json();
  }

  function readFallback() {
    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      profile: { id: "default", name: "Peserta TOEFL", targetScore: 550, updatedAt: Date.now() },
      activeSession: null,
      attempts: []
    };
  }

  function writeFallback(storeData) {
    try {
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(storeData));
    } catch (_) {}
  }

  function openDB() {
    if (dbInstance) return Promise.resolve(dbInstance);
    if (useFallback || typeof indexedDB === "undefined") {
      useFallback = true;
      return Promise.resolve(null);
    }

    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);

        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains("profile")) {
            db.createObjectStore("profile", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("activeSession")) {
            db.createObjectStore("activeSession", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("attempts")) {
            const store = db.createObjectStore("attempts", { keyPath: "id", autoIncrement: true });
            store.createIndex("byDate", "createdAt", { unique: false });
          }
        };

        req.onsuccess = (e) => {
          dbInstance = e.target.result;
          resolve(dbInstance);
        };

        req.onerror = () => {
          useFallback = true;
          resolve(null);
        };
      } catch (_) {
        useFallback = true;
        resolve(null);
      }
    });
  }

  function txPromise(storeName, mode, fn) {
    return openDB().then((db) => {
      if (!db) return null;
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const request = fn(store);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    });
  }

  return {
    async init() {
      if (typeof window !== "undefined" && /^https?:$/i.test(window.location.protocol)) {
        try {
          const health = await apiRequest("/api/health");
          if (health && health.ok) {
            useRemote = true;
            return { engine: "MySQL" };
          }
        } catch (_) {}
      }

      useRemote = false;
      await openDB();
      return { engine: useFallback ? "localStorage" : "IndexedDB" };
    },

    getEngineName() {
      if (useRemote) return "MySQL";
      return useFallback ? "LocalStorage" : "IndexedDB";
    },

    // ==================== PROFILE ====================
    async getProfile() {
      if (useRemote) {
        return await apiRequest("/api/profile");
      }
      const def = { id: "default", name: "Peserta TOEFL", targetScore: 550, updatedAt: Date.now() };
      if (useFallback) {
        return readFallback().profile || def;
      }
      const res = await txPromise("profile", "readonly", (s) => s.get("default"));
      return res || def;
    },

    async saveProfile(profileData) {
      if (useRemote) {
        return await apiRequest("/api/profile", {
          method: "PUT",
          body: JSON.stringify(profileData)
        });
      }
      const record = {
        id: "default",
        name: (profileData.name || "Peserta TOEFL").trim() || "Peserta TOEFL",
        targetScore: Number(profileData.targetScore) || 550,
        updatedAt: Date.now()
      };
      if (useFallback) {
        const fb = readFallback();
        fb.profile = record;
        writeFallback(fb);
        return record;
      }
      await txPromise("profile", "readwrite", (s) => s.put(record));
      return record;
    },

    // ==================== ACTIVE SESSION (AUTO-SAVE) ====================
    async getActiveSession() {
      if (useRemote) {
        return await apiRequest("/api/session");
      }
      if (useFallback) {
        return readFallback().activeSession || null;
      }
      const res = await txPromise("activeSession", "readonly", (s) => s.get("current"));
      return res || null;
    },

    async saveActiveSession(session) {
      if (useRemote) {
        return await apiRequest("/api/session", {
          method: "PUT",
          body: JSON.stringify(session)
        });
      }
      const record = { ...session, id: "current", updatedAt: Date.now() };
      if (useFallback) {
        const fb = readFallback();
        fb.activeSession = record;
        writeFallback(fb);
        return record;
      }
      await txPromise("activeSession", "readwrite", (s) => s.put(record));
      return record;
    },

    async clearActiveSession() {
      if (useRemote) {
        await apiRequest("/api/session", { method: "DELETE" });
        return;
      }
      if (useFallback) {
        const fb = readFallback();
        fb.activeSession = null;
        writeFallback(fb);
        return;
      }
      await txPromise("activeSession", "readwrite", (s) => s.delete("current"));
    },

    // ==================== ATTEMPTS (HISTORY) ====================
    async saveAttempt(attempt) {
      if (useRemote) {
        return await apiRequest("/api/attempts", {
          method: "POST",
          body: JSON.stringify(attempt)
        });
      }
      const record = {
        ...attempt,
        createdAt: attempt.createdAt || Date.now()
      };
      delete record.id;
      if (useFallback) {
        const fb = readFallback();
        const nextId = fb.attempts.length ? Math.max(...fb.attempts.map((a) => a.id || 0)) + 1 : 1;
        record.id = nextId;
        fb.attempts.unshift(record);
        writeFallback(fb);
        return record;
      }
      const id = await txPromise("attempts", "readwrite", (s) => s.add(record));
      return { ...record, id };
    },

    async getAllAttempts() {
      if (useRemote) {
        return (await apiRequest("/api/attempts")) || [];
      }
      if (useFallback) {
        return [...(readFallback().attempts || [])].sort((a, b) => b.createdAt - a.createdAt);
      }
      const list = await txPromise("attempts", "readonly", (s) => s.getAll());
      return (list || []).sort((a, b) => b.createdAt - a.createdAt);
    },

    async getAttemptById(id) {
      if (useRemote) {
        return await apiRequest(`/api/attempts/${encodeURIComponent(id)}`);
      }
      const numId = Number(id);
      if (useFallback) {
        return (readFallback().attempts || []).find((a) => a.id === numId) || null;
      }
      return await txPromise("attempts", "readonly", (s) => s.get(numId));
    },

    async deleteAttempt(id) {
      if (useRemote) {
        await apiRequest(`/api/attempts/${encodeURIComponent(id)}`, { method: "DELETE" });
        return;
      }
      const numId = Number(id);
      if (useFallback) {
        const fb = readFallback();
        fb.attempts = (fb.attempts || []).filter((a) => a.id !== numId);
        writeFallback(fb);
        return;
      }
      await txPromise("attempts", "readwrite", (s) => s.delete(numId));
    },

    // ==================== EXPORT / IMPORT / RESET ====================
    async exportAll() {
      if (useRemote) {
        return await apiRequest("/api/export");
      }
      const [profile, activeSession, attempts] = await Promise.all([
        this.getProfile(),
        this.getActiveSession(),
        this.getAllAttempts()
      ]);
      return {
        app: "TOEFL Interactive Simulator",
        version: 1,
        exportedAt: new Date().toISOString(),
        profile,
        activeSession,
        attempts
      };
    },

    async importAll(payload) {
      if (!payload || typeof payload !== "object") {
        throw new Error("Format file backup tidak valid.");
      }
      if (useRemote) {
        await apiRequest("/api/import", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        return;
      }
      if (payload.profile) {
        await this.saveProfile(payload.profile);
      }
      if (payload.activeSession) {
        await this.saveActiveSession(payload.activeSession);
      }
      if (Array.isArray(payload.attempts)) {
        for (const att of payload.attempts) {
          await this.saveAttempt(att);
        }
      }
    },

    async clearAllDatabase() {
      if (useRemote) {
        await apiRequest("/api/reset", { method: "DELETE" });
        return;
      }
      if (useFallback) {
        localStorage.removeItem(LS_FALLBACK_KEY);
        return;
      }
      await Promise.all([
        txPromise("profile", "readwrite", (s) => s.clear()),
        txPromise("activeSession", "readwrite", (s) => s.clear()),
        txPromise("attempts", "readwrite", (s) => s.clear())
      ]);
    }
  };
})();
