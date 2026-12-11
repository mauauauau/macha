/* ==========================================================================
   macha — Macha.Store
   --------------------------------------------------------------------------
   !!! DEMO-ONLY CLIENT-SIDE AUTHENTICATION — NOT FOR PRODUCTION !!!
   All accounts and data live in this browser's localStorage. Anyone with
   access to the browser can read/modify them. Passwords are run through a
   simple, NON-cryptographic hash only so they are not stored as plain text;
   this is NOT secure. A real deployment needs a server, HTTPS and a proper
   password hashing algorithm (bcrypt/argon2).

   Storage keys (all namespaced "macha.*"):
     macha.users           -> [{id,name,email,passHash,salt,createdAt}]
     macha.session         -> {userId, at}
     macha.data.<userId>   -> {houses:[], houseCounter:0, prefs:{}, draft:null}
   ========================================================================== */
(function (global) {
  'use strict';
  var Macha = global.Macha = global.Macha || {};

  var KEY_USERS = 'macha.users';
  var KEY_SESSION = 'macha.session';
  var KEY_DATA_PREFIX = 'macha.data.';
  var DEFAULT_PREFS = { defaultStyle: 'modern', reduceMotion: false, showLabels: true, theme: 'ivory' };
  var MOCKUP_USER = {
    id: 'u_abcde',
    name: 'Abcde Jkmn',
    email: 'abcde.jkmn@macha.design',
    salt: 'mockup',
    passHash: 'mockup',
    createdAt: '2026-01-15T08:00:00.000Z'
  };

  // Storage layer: uses localStorage when available, mirrored into window.name
  // so session & saved houses survive even across file:// pages where
  // browsers isolate or restrict localStorage.
  var WN_PREFIX = '__MACHA_STATE__:';
  function readWindowBag() {
    try {
      var n = String(global.name || '');
      if (n.indexOf(WN_PREFIX) === 0) {
        var parsed = JSON.parse(n.slice(WN_PREFIX.length));
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) { /* noop */ }
    return {};
  }
  function writeWindowBag(bag) {
    try { global.name = WN_PREFIX + JSON.stringify(bag); } catch (e) { /* noop */ }
  }
  var memory = readWindowBag();
  var hasLocalStorage = (function () {
    try {
      var t = '__macha_test__';
      global.localStorage.setItem(t, t);
      global.localStorage.removeItem(t);
      return true;
    } catch (e) {
      return false;
    }
  })();
  var ls = {
    getItem: function (k) {
      if (hasLocalStorage) {
        try {
          var v = global.localStorage.getItem(k);
          if (v != null) return v;
        } catch (e) { /* noop */ }
      }
      return Object.prototype.hasOwnProperty.call(memory, k) ? memory[k] : null;
    },
    setItem: function (k, v) {
      var sv = String(v);
      memory[k] = sv;
      writeWindowBag(memory);
      if (hasLocalStorage) {
        try { global.localStorage.setItem(k, sv); } catch (e) { /* noop */ }
      }
    },
    removeItem: function (k) {
      delete memory[k];
      writeWindowBag(memory);
      if (hasLocalStorage) {
        try { global.localStorage.removeItem(k); } catch (e) { /* noop */ }
      }
    }
  };

  function read(key, fallback) {
    try {
      var raw = ls.getItem(key);
      if (raw == null) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { ls.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  function clone(obj) {
    if (obj === undefined) return undefined;
    try { return JSON.parse(JSON.stringify(obj)); } catch (e) { return null; }
  }
  function uid(prefix) {
    return (prefix || '') + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function nowIso() { return new Date().toISOString(); }

  // DEMO-ONLY: simple non-cryptographic string hash (cyrb53 variant) applied
  // repeatedly with a salt. It merely avoids storing plain-text passwords.
  function cyrb53(str, seed) {
    var h1 = 0xdeadbeef ^ (seed || 0), h2 = 0x41c6ce57 ^ (seed || 0);
    for (var i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  function hashPassword(password, salt) {
    var h = String(salt) + '|' + String(password);
    for (var i = 0; i < 64; i++) h = cyrb53(h + salt, i);
    return h;
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function normEmail(e) { return String(e || '').trim().toLowerCase(); }

  function getUsers() { var u = read(KEY_USERS, []); return Array.isArray(u) ? u : []; }
  function setUsers(list) { write(KEY_USERS, list); }
  function findUserById(id) {
    var users = getUsers();
    for (var i = 0; i < users.length; i++) if (users[i].id === id) return users[i];
    return null;
  }
  function findUserByEmail(email) {
    var e = normEmail(email), users = getUsers();
    for (var i = 0; i < users.length; i++) if (normEmail(users[i].email) === e) return users[i];
    return null;
  }
  function publicUser(u) {
    return u ? { id: u.id, name: u.name, email: u.email, createdAt: u.createdAt } : null;
  }

  function sessionUserRecord() {
    var s = read(KEY_SESSION, null);
    if (!s || !s.userId) return null;
    var u = findUserById(s.userId);
    if (!u) { ls.removeItem(KEY_SESSION); return null; }
    return u;
  }
  function startSession(user) { write(KEY_SESSION, { userId: user.id, at: nowIso() }); }

  // ---------- per-user data ----------
  function dataKey(userId) { return KEY_DATA_PREFIX + userId; }
  function loadData(userId) {
    var d = read(dataKey(userId), null);
    if (!d || typeof d !== 'object') d = {};
    if (!Array.isArray(d.houses)) d.houses = [];
    if (typeof d.houseCounter !== 'number') d.houseCounter = d.houses.length;
    if (!d.prefs || typeof d.prefs !== 'object') d.prefs = {};
    if (d.draft === undefined) d.draft = null;
    return d;
  }
  function saveData(userId, d) { return write(dataKey(userId), d); }
  function withData(fn) {
    var u = sessionUserRecord();
    if (!u) return null;
    var d = loadData(u.id);
    return fn(d, u);
  }

  // ---------- ordinal names ----------
  var ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth',
    'Eleventh', 'Twelfth', 'Thirteenth', 'Fourteenth', 'Fifteenth', 'Sixteenth', 'Seventeenth', 'Eighteenth',
    'Nineteenth', 'Twentieth'];
  function ordinalSuffix(n) {
    var m100 = n % 100, m10 = n % 10;
    if (m100 >= 11 && m100 <= 13) return n + 'th';
    if (m10 === 1) return n + 'st';
    if (m10 === 2) return n + 'nd';
    if (m10 === 3) return n + 'rd';
    return n + 'th';
  }
  function houseNameFor(n) {
    return (n >= 1 && n <= ORDINALS.length ? ORDINALS[n - 1] : ordinalSuffix(n)) + ' House';
  }

  function sortHouses(list) {
    return list.slice().sort(function (a, b) {
      return String(b.createdAt).localeCompare(String(a.createdAt));
    });
  }

  // ======================================================================
  var Store = {
    /** Register + log in. */
    register: function (input) {
      input = input || {};
      var name = String(input.name || '').trim().replace(/\s+/g, ' ');
      var email = String(input.email || '').trim();
      var password = String(input.password || '');
      if (name.length < 2) return { ok: false, error: 'Please enter your name (at least 2 characters).', field: 'name' };
      if (name.length > 60) return { ok: false, error: 'Name must be 60 characters or fewer.', field: 'name' };
      if (!EMAIL_RE.test(email)) return { ok: false, error: 'Please enter a valid email address.', field: 'email' };
      if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.', field: 'password' };
      if (findUserByEmail(email)) return { ok: false, error: 'An account with this email already exists.', field: 'email' };
      var salt = uid('s');
      var user = {
        id: uid('u_'),
        name: name,
        email: normEmail(email),
        salt: salt,
        passHash: hashPassword(password, salt),
        createdAt: nowIso()
      };
      var users = getUsers();
      users.push(user);
      setUsers(users);
      saveData(user.id, loadData(user.id));
      startSession(user);
      return { ok: true, user: publicUser(user) };
    },

    login: function (email, password) {
      return Store.enterMockupAccount(email);
    },

    enterMockupAccount: function (emailInput) {
      var users = getUsers();
      var u = findUserById(MOCKUP_USER.id);
      if (!u) {
        u = clone(MOCKUP_USER);
        if (emailInput && EMAIL_RE.test(String(emailInput).trim())) {
          u.email = normEmail(emailInput);
        }
        users.push(u);
        setUsers(users);
        saveData(u.id, loadData(u.id));
      }
      startSession(u);
      return { ok: true, user: publicUser(u) };
    },

    logout: function () { ls.removeItem(KEY_SESSION); },

    currentUser: function () { return publicUser(sessionUserRecord()); },

    requireAuth: function () {
      var u = Store.currentUser();
      if (!u) {
        var res = Store.enterMockupAccount();
        u = res && res.user;
      }
      return u;
    },

    redirectIfLoggedIn: function () {
      if (Store.currentUser()) {
        try { global.location.replace('home.html'); } catch (e) { global.location.href = 'home.html'; }
        return true;
      }
      return false;
    },

    updateProfile: function (input) {
      var u = sessionUserRecord();
      if (!u) return { ok: false, error: 'You are not logged in.' };
      var name = String((input && input.name) || '').trim().replace(/\s+/g, ' ');
      if (name.length < 2) return { ok: false, error: 'Name must be at least 2 characters.' };
      if (name.length > 60) return { ok: false, error: 'Name must be 60 characters or fewer.' };
      var users = getUsers();
      for (var i = 0; i < users.length; i++) if (users[i].id === u.id) users[i].name = name;
      setUsers(users);
      return { ok: true, user: Store.currentUser() };
    },

    changePassword: function (oldPw, newPw) {
      var u = sessionUserRecord();
      if (!u) return { ok: false, error: 'You are not logged in.' };
      if (u.passHash !== hashPassword(String(oldPw || ''), u.salt)) return { ok: false, error: 'Your current password is incorrect.', field: 'current' };
      if (String(newPw || '').length < 6) return { ok: false, error: 'New password must be at least 6 characters.', field: 'new' };
      if (oldPw === newPw) return { ok: false, error: 'New password must be different from the current one.', field: 'new' };
      var users = getUsers();
      for (var i = 0; i < users.length; i++) {
        if (users[i].id === u.id) {
          users[i].salt = uid('s');
          users[i].passHash = hashPassword(String(newPw), users[i].salt);
        }
      }
      setUsers(users);
      return { ok: true };
    },

    // ---------- preferences ----------
    getPrefs: function () {
      var p = withData(function (d) { return d.prefs; }) || {};
      var out = clone(DEFAULT_PREFS);
      for (var k in p) if (Object.prototype.hasOwnProperty.call(p, k)) out[k] = p[k];
      return out;
    },
    setPrefs: function (partial) {
      return withData(function (d, u) {
        partial = partial || {};
        for (var k in partial) if (Object.prototype.hasOwnProperty.call(partial, k)) d.prefs[k] = partial[k];
        saveData(u.id, d);
        return Store.getPrefs();
      }) || Store.getPrefs();
    },

    // ---------- houses ----------
    listHouses: function () {
      return withData(function (d) { return clone(sortHouses(d.houses)); }) || [];
    },
    getHouse: function (id) {
      return withData(function (d) {
        for (var i = 0; i < d.houses.length; i++) if (d.houses[i].id === id) return clone(d.houses[i]);
        return null;
      });
    },
    saveHouse: function (rooms) {
      return withData(function (d, u) {
        d.houseCounter = (d.houseCounter || 0) + 1;
        var ts = nowIso();
        var house = {
          id: uid('h_'),
          name: houseNameFor(d.houseCounter),
          createdAt: ts,
          updatedAt: ts,
          rooms: clone(rooms || {})
        };
        d.houses.push(house);
        if (!saveData(u.id, d)) return null;
        return clone(house);
      });
    },
    updateHouse: function (id, rooms) {
      return withData(function (d, u) {
        for (var i = 0; i < d.houses.length; i++) {
          if (d.houses[i].id === id) {
            d.houses[i].rooms = clone(rooms || {});
            d.houses[i].updatedAt = nowIso();
            saveData(u.id, d);
            return clone(d.houses[i]);
          }
        }
        return null;
      });
    },
    renameHouse: function (id, name) {
      var n = String(name || '').trim().replace(/\s+/g, ' ');
      if (!n) return { ok: false, error: 'Please enter a name.' };
      if (n.length > 60) return { ok: false, error: 'Name must be 60 characters or fewer.' };
      var res = withData(function (d, u) {
        for (var i = 0; i < d.houses.length; i++) {
          if (d.houses[i].id === id) {
            d.houses[i].name = n;
            d.houses[i].updatedAt = nowIso();
            saveData(u.id, d);
            return { ok: true, house: clone(d.houses[i]) };
          }
        }
        return { ok: false, error: 'House not found.' };
      });
      return res || { ok: false, error: 'You are not logged in.' };
    },
    deleteHouse: function (id) {
      return !!withData(function (d, u) {
        var before = d.houses.length;
        d.houses = d.houses.filter(function (h) { return h.id !== id; });
        saveData(u.id, d);
        return d.houses.length !== before;
      });
    },

    // ---------- visualizer draft ----------
    getDraft: function () { return withData(function (d) { return clone(d.draft); }) || null; },
    saveDraft: function (obj) {
      return !!withData(function (d, u) { d.draft = clone(obj); return saveData(u.id, d); });
    },
    clearDraft: function () {
      return !!withData(function (d, u) { d.draft = null; return saveData(u.id, d); });
    },

    // helpers exposed for UI use
    houseNameFor: houseNameFor,
    isValidEmail: function (e) { return EMAIL_RE.test(String(e || '').trim()); },
    DEFAULT_PREFS: clone(DEFAULT_PREFS)
  };

  Macha.Store = Store;
})(window);
