/* ==========================================================================
   macha — Visualizer page logic (visualizer.html)
   Manages 4-room house state, style unlocking (first 3 unlocked; all 10 at 20+
   saved houses), desktop scroll/hover drawers, mobile vertical layout, and save.
   ========================================================================== */
(function () {
  'use strict';
  var Macha = window.Macha || {};
  var Store = Macha.Store, UI = Macha.UI, Data = Macha.Data, Renderer = Macha.Renderer;
  if (!Store || !UI || !Data || !Renderer) return;
  var user = Store.requireAuth();
  if (!user) return;
  Macha.Nav.mount('visualizer');

  var esc = UI.escapeHtml;
  var STYLES = Data.STYLES || [];
  var ROOMS = Data.ROOMS || [];
  var UNLOCKED_STARTERS = ['modern', 'contemporary', 'scandinavian'];

  var prefs = Store.getPrefs();
  if (prefs.showLabels === false) document.documentElement.classList.add('hide-option-labels');

  function savedCount() { return Store.listHouses().length; }
  function isStyleUnlocked(styleId) {
    if (savedCount() >= 20) return true;
    return UNLOCKED_STARTERS.indexOf(styleId) !== -1;
  }

  /* ---------------- Initial House State ---------------- */
  var params = new URLSearchParams(location.search);
  var editHouseId = params.get('house');
  var requestedStyle = params.get('style');
  var requestedRoom = params.get('room');

  var startStyle = isStyleUnlocked(requestedStyle) ? requestedStyle
    : isStyleUnlocked(prefs.defaultStyle) ? prefs.defaultStyle
    : 'modern';

  var houseState = null;
  var editingHouse = null;

  if (editHouseId) {
    editingHouse = Store.getHouse(editHouseId);
    if (editingHouse && editingHouse.rooms) {
      houseState = editingHouse.rooms;
    }
  }
  if (!houseState) {
    var draft = Store.getDraft();
    if (draft && draft.living && draft.kitchen && draft.bedroom && draft.bathroom) {
      houseState = draft;
    } else {
      houseState = Data.defaultHouse(startStyle);
    }
  }

  // If URL explicitly asked for a style or room, apply it cleanly
  if (requestedStyle && isStyleUnlocked(requestedStyle) && !editHouseId) {
    ROOMS.forEach(function (r) {
      houseState[r.id] = { style: requestedStyle, selections: Data.defaultSelections(requestedStyle, r.id) };
    });
  }

  // Ensure every room has valid unlocked style, selections & finishes
  ROOMS.forEach(function (r) {
    if (!houseState[r.id] || !Data.getStyle(houseState[r.id].style) || !isStyleUnlocked(houseState[r.id].style)) {
      houseState[r.id] = { style: startStyle, selections: Data.defaultSelections(startStyle, r.id), finishes: {} };
    } else if (!houseState[r.id].finishes) {
      houseState[r.id].finishes = {};
    }
  });

  var activeRoomId = (requestedRoom && Data.getRoom(requestedRoom)) ? requestedRoom : ROOMS[0].id;
  var activeCatId = Data.getRoom(activeRoomId).categories[0].id;
  var dirtyRooms = {};

  function persistDraft() {
    if (!editingHouse) Store.saveDraft(houseState);
  }
  persistDraft();

  /* ---------------- Icons for categories ---------------- */
  var CAT_ICONS = {
    wall: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v6M15 10v10"/></svg>',
    floor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l4-12h8l4 12H4z"/><path d="M8 12h8M12 6v12"/></svg>',
    sofa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 12a2 2 0 0 1 2 2v3h16v-3a2 2 0 1 1 4 0v5H0v-5a2 2 0 0 1 2-2z"/></svg>',
    cabinet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 11h18M12 11v9M8 7.5h1M15 7.5h1"/></svg>',
    dining: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16M7 11v8M17 11v8M3 14h2M19 14h2"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8"/><path d="M3 14h18M7 11h4"/></svg>',
    tub: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3z"/><path d="M6 12V7a2 2 0 0 1 4 0"/></svg>',
    lamp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 11l2-6h4l2 6H8z"/><path d="M12 11v8M8 19h8"/></svg>'
  };

  /* ---------------- Build Desktop 4-Room Stage ---------------- */
  var deskStage = document.getElementById('desk-rooms-stage');
  deskStage.innerHTML = ROOMS.map(function (r, idx) {
    return '<section class="viz-room-section" id="viz-room-' + esc(r.id) + '" data-room="' + esc(r.id) + '" aria-label="' + esc(r.name) + '">' +
      '<div class="viz-room-canvas" id="canvas-' + esc(r.id) + '">' +
      '<div class="viz-room-badge"><span class="viz-room-badge-num">0' + (idx + 1) + '</span><span>' + esc(r.name) + '</span> · <span id="badge-style-' + esc(r.id) + '"></span></div>' +
      '<div class="viz-room-render" id="render-' + esc(r.id) + '"></div>' +
      '</div></section>';
  }).join('');

  /* ---------------- Render Functions ---------------- */
  function renderRoomVisual(roomId) {
    var st = houseState[roomId];
    var html = Renderer.renderRoom(roomId, st, { interactive: true });
    var deskEl = document.getElementById('render-' + roomId);
    if (deskEl) deskEl.innerHTML = html;

    var styleObj = Data.getStyle(st.style);
    var badge = document.getElementById('badge-style-' + roomId);
    if (badge && styleObj) badge.textContent = styleObj.name;

    if (roomId === activeRoomId) {
      var mobVp = document.getElementById('mob-viewport');
      if (mobVp) {
        mobVp.innerHTML =
          '<div class="viz-room-badge"><span class="viz-room-badge-num">0' + (roomIndex(roomId) + 1) + '</span><span>' +
          esc(Data.getRoom(roomId).name) + '</span> · <span>' + esc(styleObj ? styleObj.name : '') + '</span></div>' + html;
      }
    }
    renderSaveSummary();
  }

  function roomIndex(id) {
    for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].id === id) return i;
    return 0;
  }

  function renderRoomPills() {
    var html = ROOMS.map(function (r) {
      var on = r.id === activeRoomId;
      return '<button type="button" class="viz-room-pill' + (on ? ' is-active' : '') + '" data-room-nav="' + esc(r.id) + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '">' + esc(r.short) + '</button>';
    }).join('');
    document.getElementById('desk-room-pills').innerHTML = html;
    document.getElementById('mob-room-tabs').innerHTML = html;
  }

  function renderStyleTracks() {
    var activeStyleId = houseState[activeRoomId].style;
    var lockSvg = '<svg class="style-pill-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

    var html = STYLES.map(function (s) {
      var unlocked = isStyleUnlocked(s.id);
      var on = s.id === activeStyleId;
      var dots = (s.swatch || []).slice(0, 3).map(function (c) {
        return '<span style="background:' + esc(c) + '"></span>';
      }).join('');
      return '<button type="button" class="style-pill' + (on ? ' is-active' : '') + (unlocked ? '' : ' is-locked') + '" data-style-pick="' + esc(s.id) + '"' +
        (unlocked ? '' : ' aria-disabled="true" title="Create 20 house designs to unlock ' + esc(s.name) + '"') + '>' +
        '<span class="style-pill-dots" aria-hidden="true">' + dots + '</span>' +
        '<span>' + esc(s.name) + '</span>' +
        (unlocked ? '' : lockSvg) +
        '</button>';
    }).join('');

    document.getElementById('desk-style-track').innerHTML = html;
    document.getElementById('mob-style-track').innerHTML = html;
  }

  function renderCategories() {
    var room = Data.getRoom(activeRoomId);
    if (!room) return;
    if (!room.categories.some(function (c) { return c.id === activeCatId; })) {
      activeCatId = room.categories[0].id;
    }

    document.getElementById('desk-cat-list').innerHTML = room.categories.map(function (c) {
      var on = c.id === activeCatId;
      return '<button type="button" class="viz-cat-btn' + (on ? ' is-active' : '') + '" data-cat-pick="' + esc(c.id) + '">' +
        '<span class="viz-cat-icon">' + (CAT_ICONS[c.icon] || CAT_ICONS.lamp) + '</span>' +
        '<span>' + esc(c.label) + '</span></button>';
    }).join('');

    document.getElementById('mob-cat-list').innerHTML = room.categories.map(function (c) {
      var on = c.id === activeCatId;
      return '<button type="button" class="viz-mob-cat-btn' + (on ? ' is-active' : '') + '" data-cat-pick="' + esc(c.id) + '">' + esc(c.label) + '</button>';
    }).join('');
  }

  function renderChoices() {
    var room = Data.getRoom(activeRoomId);
    var cat = Data.getCategory(activeRoomId, activeCatId);
    var st = houseState[activeRoomId];
    var opts = Data.getOptions(st.style, activeRoomId, activeCatId);
    var selectedId = st.selections[activeCatId];

    document.getElementById('desk-choices-title').textContent = (room ? room.name + ' · ' : '') + (cat ? cat.label : '');
    document.getElementById('mob-choices-title').textContent = '3. ' + (cat ? cat.label : 'Choices');

    var html = opts.map(function (opt) {
      var on = opt.id === selectedId;
      return '<button type="button" class="viz-choice-card' + (on ? ' is-selected' : '') + '" data-opt-pick="' + esc(opt.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<div class="viz-choice-thumb">' + Renderer.renderOptionPreview(st.style, activeRoomId, activeCatId, opt) + '</div>' +
        '<span class="viz-choice-name">' + esc(opt.name) + '</span>' +
        '</button>';
    }).join('');

    document.getElementById('desk-choices-row').innerHTML = html;
    document.getElementById('mob-choices-row').innerHTML = html;

    // Color & material finish swatches (changes finish without replacing the model)
    var finishes = Renderer.getFinishes ? Renderer.getFinishes(st.style, activeCatId) : [];
    var activeFinish = st.finishes && st.finishes[activeCatId];
    var finishHtml = '';
    if (finishes.length) {
      finishHtml = '<span class="finish-label">Color / Finish:</span>' +
        '<button type="button" class="finish-swatch' + (!activeFinish ? ' is-selected' : '') + '" data-finish-pick="default" aria-pressed="' + (!activeFinish ? 'true' : 'false') + '">' +
        '<span class="finish-dot" style="background:linear-gradient(135deg,#fefae0,#d4a373)"></span><span>Default</span></button>' +
        finishes.map(function (f) {
          var selOn = activeFinish && activeFinish.id === f.id;
          return '<button type="button" class="finish-swatch' + (selOn ? ' is-selected' : '') + '" data-finish-pick="' + esc(f.id) + '" aria-pressed="' + (selOn ? 'true' : 'false') + '">' +
            '<span class="finish-dot" style="background:' + esc(f.color) + '"></span><span>' + esc(f.name) + '</span></button>';
        }).join('');
    }
    document.getElementById('desk-finish-row').innerHTML = finishHtml;
    document.getElementById('mob-finish-row').innerHTML = finishHtml;
  }

  function updateNextButton() {
    var idx = roomIndex(activeRoomId);
    var btn = document.getElementById('viz-next-room');
    var lbl = document.getElementById('viz-next-label');
    if (idx < ROOMS.length - 1) {
      lbl.textContent = 'Next: ' + ROOMS[idx + 1].short;
      btn.setAttribute('data-action', 'next');
    } else {
      lbl.textContent = 'Save House';
      btn.setAttribute('data-action', 'save-jump');
    }
  }

  function renderSaveSummary() {
    var host = document.getElementById('save-house-summary');
    if (!host) return;
    host.innerHTML = ROOMS.map(function (r) {
      var s = Data.getStyle(houseState[r.id].style);
      return '<span class="chip chip-sand">' + esc(r.short) + ': <strong>' + esc(s ? s.name : '') + '</strong></span>';
    }).join('');
  }

  function syncControls(skipRoomRender) {
    renderRoomPills();
    renderStyleTracks();
    renderCategories();
    renderChoices();
    updateNextButton();
    if (!skipRoomRender) renderRoomVisual(activeRoomId);
  }

  /* ---------------- Actions ---------------- */
  function setActiveRoom(roomId, scrollDesktop) {
    if (!Data.getRoom(roomId) || roomId === activeRoomId) return;
    activeRoomId = roomId;
    syncControls();
    if (scrollDesktop && window.innerWidth >= 900) {
      var target = document.getElementById('viz-room-' + roomId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function selectStyle(styleId) {
    if (!isStyleUnlocked(styleId)) {
      var left = Math.max(0, 20 - savedCount());
      UI.toast('Locked style — create ' + left + ' more house ' + (left === 1 ? 'design' : 'designs') + ' to unlock all 10 styles.', 'info');
      return;
    }
    // Apply to active room AND any rooms not yet manually customized
    ROOMS.forEach(function (r) {
      if (r.id === activeRoomId || !dirtyRooms[r.id]) {
        houseState[r.id] = { style: styleId, selections: Data.defaultSelections(styleId, r.id), finishes: {} };
        renderRoomVisual(r.id);
      }
    });
    persistDraft();
    syncControls();
  }

  function selectCategory(catId) {
    activeCatId = catId;
    renderCategories();
    renderChoices();
    // Temporarily keep bottom choices expanded so desktop users see immediate update
    var dock = document.getElementById('desk-choices-dock');
    dock.classList.add('is-expanded');
    clearTimeout(dock._t);
    dock._t = setTimeout(function () { dock.classList.remove('is-expanded'); }, 1800);
  }

  function selectOption(optId) {
    houseState[activeRoomId].selections[activeCatId] = optId;
    if (houseState[activeRoomId].finishes) delete houseState[activeRoomId].finishes[activeCatId];
    dirtyRooms[activeRoomId] = true;
    persistDraft();
    renderRoomVisual(activeRoomId);
    renderChoices();
  }

  function selectFinish(finishId) {
    var st = houseState[activeRoomId];
    if (!st.finishes) st.finishes = {};
    if (finishId === 'default') {
      delete st.finishes[activeCatId];
    } else {
      var list = Renderer.getFinishes ? Renderer.getFinishes(st.style, activeCatId) : [];
      var found = null;
      for (var i = 0; i < list.length; i++) if (list[i].id === finishId) { found = list[i]; break; }
      if (found) st.finishes[activeCatId] = found;
    }
    dirtyRooms[activeRoomId] = true;
    persistDraft();
    renderRoomVisual(activeRoomId);
    renderChoices();
  }

  /* ---------------- Event Delegation ---------------- */
  document.addEventListener('click', function (e) {
    var rBtn = e.target.closest('[data-room-nav]');
    if (rBtn) { setActiveRoom(rBtn.getAttribute('data-room-nav'), true); return; }

    var sBtn = e.target.closest('[data-style-pick]');
    if (sBtn) { selectStyle(sBtn.getAttribute('data-style-pick')); return; }

    var cBtn = e.target.closest('[data-cat-pick]');
    if (cBtn) { selectCategory(cBtn.getAttribute('data-cat-pick')); return; }

    var oBtn = e.target.closest('[data-opt-pick]');
    if (oBtn) { selectOption(oBtn.getAttribute('data-opt-pick')); return; }

    var fBtn = e.target.closest('[data-finish-pick]');
    if (fBtn) { selectFinish(fBtn.getAttribute('data-finish-pick')); return; }
  });

  // Carousel scroll arrows (desktop & mobile)
  function bindArrows(prevId, nextId, trackId) {
    var track = document.getElementById(trackId);
    document.getElementById(prevId).addEventListener('click', function () {
      track.scrollBy({ left: -180, behavior: 'smooth' });
    });
    document.getElementById(nextId).addEventListener('click', function () {
      track.scrollBy({ left: 180, behavior: 'smooth' });
    });
  }
  bindArrows('desk-style-prev', 'desk-style-next', 'desk-style-track');
  bindArrows('mob-style-prev', 'mob-style-next', 'mob-style-track');

  // Down-arrow next room button
  document.getElementById('viz-next-room').addEventListener('click', function () {
    var idx = roomIndex(activeRoomId);
    if (idx < ROOMS.length - 1) {
      var nextId = ROOMS[idx + 1].id;
      setActiveRoom(nextId, true);
      if (window.innerWidth < 900) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      document.getElementById('viz-save-band').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Desktop scroll spy so scrolling through rooms updates active controls cleanly without flickering rooms
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      if (window.innerWidth < 900) return;
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var rid = en.target.getAttribute('data-room');
          if (rid && rid !== activeRoomId) {
            activeRoomId = rid;
            syncControls(true);
          }
        }
      });
    }, { threshold: 0.55 });
    ROOMS.forEach(function (r) {
      var sec = document.getElementById('viz-room-' + r.id);
      if (sec) io.observe(sec);
    });

    // Hide floating desktop drawers when scrolled down to Save House section
    var saveBand = document.getElementById('viz-save-band');
    var shell = document.querySelector('.viz-shell');
    if (saveBand && shell) {
      var saveIo = new IntersectionObserver(function (entries) {
        if (window.innerWidth < 900) { shell.classList.remove('is-at-save'); return; }
        entries.forEach(function (en) {
          shell.classList.toggle('is-at-save', en.isIntersecting);
        });
      }, { threshold: 0.2 });
      saveIo.observe(saveBand);
    }
  }

  // Save House Design
  document.getElementById('save-house-btn').addEventListener('click', function () {
    var saved = editingHouse
      ? Store.updateHouse(editingHouse.id, houseState)
      : Store.saveHouse(houseState);
    if (!saved) {
      UI.toast('Could not save house design.', 'error');
      return;
    }
    if (!editingHouse) Store.clearDraft();
    location.href = 'collection.html?saved=' + encodeURIComponent(saved.id);
  });

  /* ---------------- Initial Render ---------------- */
  ROOMS.forEach(function (r) { renderRoomVisual(r.id); });
  syncControls();
  if (requestedRoom && Data.getRoom(requestedRoom) && window.innerWidth >= 900) {
    setTimeout(function () {
      var el = document.getElementById('viz-room-' + requestedRoom);
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 60);
  }
})();
