/* Fundament – Speicherung
   Drei Ebenen:
   1. localStorage (synchron, sofort bei jeder Änderung)
   2. IndexedDB (zweite Kopie + tägliche Wiederherstellungspunkte)
   3. Cloud (Cloudflare Pages Function + D1, nur wenn eingerichtet)
   Bei unterschiedlichen Ständen gewinnt der neueste (updatedAt). */
(function () {
  'use strict';
  var LS_KEY = 'fundament_state_v1';
  var LS_PREV = 'fundament_state_prev';
  var LS_META = 'fundament_meta_v1';
  var DB_NAME = 'fundament';
  var DB_VER = 1;
  var API = 'api/state';

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function freshState() {
    return {
      v: 1,
      createdAt: Date.now(),
      updatedAt: 0,
      settings: { goalMin: 30, start: '2026-12-14', name: '' },
      cards: {},        // id -> {b: box, d: due 'YYYY-MM-DD', r: right, w: wrong, t: last ts}
      lessons: {},      // nr -> {read:bool, cards:bool, check:bool, practice:bool, done:ts, checkScore}
      time: {},         // 'YYYY-MM-DD' -> Sekunden
      mistakes: {},     // card id -> ts (Fehlerheft)
      tests: {},        // key -> {best, last, ts}
      einwaende: {},    // id -> {own: text, rating: 1..3, ts}
      pitch: {},        // '30s' | '2min' | '5min' | 'nutzen' -> text
      journal: [],      // {d, text}
      glossarEigen: [], // {t, e}
      checks: {},       // checklisten-id -> {item: bool}
      notes: {},        // frei
      resume: null,     // {route, label, ts}
      briefRead: {}     // Briefing-ID -> ts gelesen
    };
  }

  // ---------- Hilfen ----------
  function safeParse(str) {
    try { return str ? JSON.parse(str) : null; } catch (e) { return null; }
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

  function normalize(s) {
    var base = freshState();
    if (!s || typeof s !== 'object') return base;
    for (var k in base) {
      if (!(k in s) || s[k] === undefined || s[k] === null) s[k] = base[k];
    }
    if (!s.settings || typeof s.settings !== 'object') s.settings = base.settings;
    for (var sk in base.settings) if (!(sk in s.settings)) s.settings[sk] = base.settings[sk];
    if (!Array.isArray(s.journal)) s.journal = [];
    if (!Array.isArray(s.glossarEigen)) s.glossarEigen = [];
    return s;
  }

  // ---------- IndexedDB ----------
  var dbPromise = null;
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve) {
      if (!('indexedDB' in window)) { resolve(null); return; }
      var req;
      try { req = indexedDB.open(DB_NAME, DB_VER); } catch (e) { resolve(null); return; }
      req.onupgradeneeded = function () {
        var db = req.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        if (!db.objectStoreNames.contains('snapshots')) db.createObjectStore('snapshots');
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { resolve(null); };
      req.onblocked = function () { resolve(null); };
    });
    return dbPromise;
  }
  function idbGet(store, key) {
    return openDB().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(store, 'readonly');
          var r = tx.objectStore(store).get(key);
          r.onsuccess = function () { resolve(r.result || null); };
          r.onerror = function () { resolve(null); };
        } catch (e) { resolve(null); }
      });
    });
  }
  function idbPut(store, key, val) {
    return openDB().then(function (db) {
      if (!db) return false;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(store, 'readwrite');
          tx.objectStore(store).put(val, key);
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
          tx.onabort = function () { resolve(false); };
        } catch (e) { resolve(false); }
      });
    });
  }
  function idbKeys(store) {
    return openDB().then(function (db) {
      if (!db) return [];
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(store, 'readonly');
          var r = tx.objectStore(store).getAllKeys();
          r.onsuccess = function () { resolve(r.result || []); };
          r.onerror = function () { resolve([]); };
        } catch (e) { resolve([]); }
      });
    });
  }
  function idbDel(store, key) {
    return openDB().then(function (db) {
      if (!db) return false;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(store, 'readwrite');
          tx.objectStore(store).delete(key);
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
        } catch (e) { resolve(false); }
      });
    });
  }

  // ---------- Store ----------
  var Store = {
    state: freshState(),
    meta: { cloud: 'unbekannt', cloudAt: 0, localAt: 0, idbAt: 0, lastError: '' },
    listeners: [],
    _pushTimer: null,
    _dirtyCloud: false,
    _pushing: false,
    _cloudAvailable: null, // null = unbekannt, true/false

    on: function (fn) { this.listeners.push(fn); },
    emit: function (what) { for (var i = 0; i < this.listeners.length; i++) { try { this.listeners[i](what); } catch (e) {} } },

    init: function () {
      var self = this;
      var ls = normalize(safeParse(lsGet(LS_KEY)));
      var metaLs = safeParse(lsGet(LS_META));
      if (metaLs) { self.meta.cloudAt = metaLs.cloudAt || 0; }
      self.state = ls;
      self.meta.localAt = ls.updatedAt || 0;
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
      return idbGet('kv', 'state').then(function (fromIdb) {
        if (fromIdb && typeof fromIdb === 'object') {
          var n = normalize(fromIdb);
          if ((n.updatedAt || 0) > (self.state.updatedAt || 0)) {
            self.state = n;
            lsSet(LS_KEY, JSON.stringify(n));
          }
          self.meta.idbAt = n.updatedAt || 0;
        }
        self.meta.localAt = self.state.updatedAt || 0;
        if ((self.state.updatedAt || 0) > (self.meta.cloudAt || 0)) self._dirtyCloud = true;
        self._bindLifecycle();
        self.emit('loaded');
        return self.state;
      });
    },

    // Jede Änderung läuft hierüber
    change: function (mutator, opts) {
      try { mutator(this.state); } catch (e) { console.error(e); }
      this.state.updatedAt = Date.now();
      this.persistLocal();
      this._dirtyCloud = true;
      this.schedulePush((opts && opts.delay) || 3000);
      this.emit('changed');
    },

    persistLocal: function () {
      var json = JSON.stringify(this.state);
      var ok = lsSet(LS_KEY, json);
      if (!ok) this.meta.lastError = 'Lokaler Speicher voll oder gesperrt';
      this.meta.localAt = this.state.updatedAt;
      var self = this;
      var snap = JSON.parse(json);
      return idbPut('kv', 'state', snap).then(function (r) {
        if (r) self.meta.idbAt = snap.updatedAt;
        return self._dailySnapshot(snap).then(function () { return ok && r; });
      });
    },

    _dailySnapshot: function (snap) {
      var key = today();
      return idbGet('snapshots', key).then(function (existing) {
        // pro Tag eine frühe und laufend eine späte Version
        var rec = existing || { first: snap, last: snap };
        rec.last = snap;
        return idbPut('snapshots', key, rec);
      }).then(function () {
        return idbKeys('snapshots');
      }).then(function (keys) {
        keys.sort();
        var del = keys.slice(0, Math.max(0, keys.length - 14));
        return Promise.all(del.map(function (k) { return idbDel('snapshots', k); }));
      });
    },

    listSnapshots: function () {
      return idbKeys('snapshots').then(function (keys) {
        keys.sort().reverse();
        return Promise.all(keys.map(function (k) {
          return idbGet('snapshots', k).then(function (rec) { return { day: k, rec: rec }; });
        }));
      });
    },

    restore: function (stateObj, reason) {
      lsSet(LS_PREV, JSON.stringify(this.state));
      var s = normalize(JSON.parse(JSON.stringify(stateObj)));
      s.updatedAt = Date.now();
      this.state = s;
      this.persistLocal();
      this._dirtyCloud = true;
      this.schedulePush(500);
      this.emit('restored:' + (reason || ''));
    },

    // ---------- Cloud ----------
    _setCloud: function (status, err) {
      this.meta.cloud = status;
      if (err !== undefined) this.meta.lastError = err;
      lsSet(LS_META, JSON.stringify({ cloudAt: this.meta.cloudAt }));
      this.emit('cloud');
    },

    schedulePush: function (ms) {
      var self = this;
      if (self._pushTimer) clearTimeout(self._pushTimer);
      self._pushTimer = setTimeout(function () { self.push(); }, ms);
    },

    pull: function () {
      var self = this;
      if (location.protocol === 'file:') { self._cloudAvailable = false; self._setCloud('nicht eingerichtet'); return Promise.resolve('none'); }
      return fetch(API, { method: 'GET', credentials: 'same-origin', cache: 'no-store', redirect: 'manual', headers: { 'Accept': 'application/json' } })
        .then(function (res) {
          if (res.type === 'opaqueredirect' || res.status === 0 || (res.status >= 300 && res.status < 400)) { self._cloudAvailable = false; self._setCloud('Anmeldung nötig', 'Anmeldung abgelaufen. Bitte App neu laden und mit E-Mail-Code anmelden.'); return 'auth'; }
          var ct = res.headers.get('content-type') || '';
          if (res.status === 404 && ct.indexOf('json') < 0) { self._cloudAvailable = false; self._setCloud('nicht eingerichtet'); return 'none'; }
          if (res.status === 401 || res.status === 403) { self._cloudAvailable = false; self._setCloud('Anmeldung nötig', 'Cloud verlangt eine Anmeldung. Seite neu laden.'); return 'auth'; }
          if (ct.indexOf('json') < 0) { self._cloudAvailable = false; self._setCloud('nicht eingerichtet'); return 'none'; }
          return res.json().then(function (data) {
            if (!res.ok) { self._cloudAvailable = false; self._setCloud('Fehler', (data && data.error) || ('HTTP ' + res.status)); return 'error'; }
            self._cloudAvailable = true;
            if (data && data.state && (data.updatedAt || 0) > (self.state.updatedAt || 0)) {
              lsSet(LS_PREV, JSON.stringify(self.state));
              self.state = normalize(data.state);
              self.state.updatedAt = data.updatedAt;
              self.meta.cloudAt = data.updatedAt;
              self._dirtyCloud = false;
              self.persistLocal();
              self._setCloud('aktuell', '');
              self.emit('restored:cloud');
              return 'adopted';
            }
            if (data && data.updatedAt) self.meta.cloudAt = data.updatedAt;
            if ((self.state.updatedAt || 0) > (self.meta.cloudAt || 0)) {
              self._dirtyCloud = true;
              return self.push().then(function () { return 'pushed'; });
            }
            self._dirtyCloud = false;
            self._setCloud('aktuell', '');
            return 'same';
          });
        })
        .catch(function (e) {
          self._cloudAvailable = self._cloudAvailable === true ? true : false;
          self._setCloud(navigator.onLine === false ? 'offline' : 'nicht erreichbar', String(e && e.message || e));
          return 'error';
        });
    },

    push: function (force) {
      var self = this;
      if (location.protocol === 'file:') return Promise.resolve(false);
      if (self._cloudAvailable === false && !force) return Promise.resolve(false);
      if (!self._dirtyCloud && !force) return Promise.resolve(true);
      if (self._pushing) { self.schedulePush(1500); return Promise.resolve(false); }
      self._pushing = true;
      var payload = { state: self.state, updatedAt: self.state.updatedAt };
      self._setCloud('speichert …');
      return fetch(API, {
        method: 'PUT', credentials: 'same-origin', cache: 'no-store', redirect: 'manual',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (res.type === 'opaqueredirect' || res.status === 0 || (res.status >= 300 && res.status < 400)) { self._cloudAvailable = false; self._setCloud('Anmeldung nötig', 'Anmeldung abgelaufen. Bitte App neu laden.'); return false; }
        var ct = res.headers.get('content-type') || '';
        if (ct.indexOf('json') < 0) { self._cloudAvailable = false; self._setCloud(res.status === 404 ? 'nicht eingerichtet' : 'Anmeldung nötig'); return false; }
        return res.json().then(function (data) {
          if (res.status === 409 && data && data.state) {
            // Cloud ist neuer (z. B. anderes Gerät): neueren Stand übernehmen
            lsSet(LS_PREV, JSON.stringify(self.state));
            self.state = normalize(data.state);
            self.state.updatedAt = data.updatedAt;
            self.meta.cloudAt = data.updatedAt;
            self._dirtyCloud = false;
            self.persistLocal();
            self._setCloud('aktuell', '');
            self.emit('restored:cloud');
            return true;
          }
          if (!res.ok) { self._setCloud('Fehler', (data && data.error) || ('HTTP ' + res.status)); return false; }
          self._cloudAvailable = true;
          self.meta.cloudAt = data.updatedAt || payload.updatedAt;
          if ((self.state.updatedAt || 0) <= self.meta.cloudAt) self._dirtyCloud = false;
          self._setCloud('aktuell', '');
          return true;
        });
      }).catch(function (e) {
        self._setCloud(navigator.onLine === false ? 'offline' : 'ausstehend', String(e && e.message || e));
        return false;
      }).then(function (r) {
        self._pushing = false;
        if (self._dirtyCloud && self._cloudAvailable) self.schedulePush(30000);
        return r;
      });
    },

    // Speichern-Button: alles sofort und mit Rückmeldung
    saveNow: function () {
      var self = this;
      if (!self.state.updatedAt) self.state.updatedAt = Date.now();
      var json = JSON.stringify(self.state);
      var lsOk = lsSet(LS_KEY, json);
      var verify = safeParse(lsGet(LS_KEY));
      lsOk = lsOk && verify && verify.updatedAt === self.state.updatedAt;
      return idbPut('kv', 'state', JSON.parse(json)).then(function (idbOk) {
        return idbGet('kv', 'state').then(function (back) {
          idbOk = idbOk && back && back.updatedAt === self.state.updatedAt;
          if (idbOk) self.meta.idbAt = self.state.updatedAt;
          var cloudP;
          if (self._cloudAvailable === false && location.protocol !== 'file:') {
            cloudP = self.pull().then(function () { return self._cloudAvailable ? self.push(true) : null; });
          } else if (location.protocol === 'file:') {
            cloudP = Promise.resolve(null);
          } else {
            self._dirtyCloud = true;
            cloudP = self.push(true);
          }
          return cloudP.then(function (c) {
            return { local: !!lsOk, idb: !!idbOk, cloud: c === null ? null : !!(self._cloudAvailable && !self._dirtyCloud), at: new Date() };
          });
        });
      });
    },

    _bindLifecycle: function () {
      var self = this;
      function flush() {
        // localStorage ist bereits synchron aktuell; Cloud per keepalive anstoßen
        if (!self._dirtyCloud || !self._cloudAvailable || location.protocol === 'file:') return;
        try {
          var body = JSON.stringify({ state: self.state, updatedAt: self.state.updatedAt });
          if (body.length < 60000) {
            fetch(API, { method: 'PUT', keepalive: true, credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: body });
          }
        } catch (e) {}
      }
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') flush();
        else self.pull();
      });
      window.addEventListener('pagehide', flush);
      window.addEventListener('online', function () { self.pull(); });
      setInterval(function () { if (self._dirtyCloud && self._cloudAvailable) self.push(); }, 60000);
    },

    exportJSON: function () {
      return JSON.stringify({ app: 'Fundament', exportedAt: new Date().toISOString(), state: this.state }, null, 1);
    },
    importJSON: function (text) {
      var data = safeParse(text);
      var st = data && data.state ? data.state : data;
      if (!st || typeof st !== 'object' || !('cards' in st)) throw new Error('Datei ist keine Fundament-Sicherung.');
      this.restore(st, 'import');
    },
    previous: function () { return safeParse(lsGet(LS_PREV)); },
    today: today
  };

  window.Store = Store;
})();
