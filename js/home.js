/* ==========================================================================
   macha — home page logic (home.html)
   ========================================================================== */
(function () {
  'use strict';
  var Macha = window.Macha || {};
  var Store = Macha.Store, UI = Macha.UI;
  if (!Store || !UI) return;
  var user = Store.requireAuth();
  if (!user) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  Macha.Nav.mount('home');

  var esc = UI.escapeHtml;
  var Data = Macha.Data || {};
  var Images = Macha.Images || {};
  var STYLES = Data.STYLES || [];
  var ROOMS = Data.ROOMS || [];
  var UNLOCKED_STARTERS = ['modern', 'contemporary', 'scandinavian'];

  /* ---------------- Welcome ---------------- */
  var h = new Date().getHours();
  document.getElementById('welcome-greeting').textContent =
    h < 5 ? 'Up late, dreamer' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  var firstName = String(user.name).split(' ')[0] || user.name;
  document.getElementById('welcome-name').textContent = firstName;
  document.title = 'Welcome, ' + firstName + '! — macha';

  var houses = Store.listHouses();
  var houseCount = houses.length;
  var allUnlocked = houseCount >= 20;

  function isUnlocked(styleId) {
    return allUnlocked || UNLOCKED_STARTERS.indexOf(styleId) !== -1;
  }

  document.getElementById('stat-houses').textContent = String(houseCount);
  document.getElementById('stat-houses-label').textContent = houseCount === 1 ? 'saved house' : 'saved houses';
  if (houseCount) {
    var latest = houses[0];
    document.getElementById('stat-latest-name').textContent = latest.name;
    var link = document.getElementById('stat-latest-link');
    link.textContent = 'Continue editing';
    link.href = 'visualizer.html?house=' + encodeURIComponent(latest.id);
  }

  /* ---------------- Unlock Progress ---------------- */
  var pct = Math.min(100, Math.round((houseCount / 20) * 100));
  document.getElementById('unlock-progress-count').textContent = Math.min(houseCount, 20) + ' / 20';
  document.getElementById('unlock-bar').setAttribute('aria-valuenow', String(Math.min(houseCount, 20)));
  document.getElementById('unlock-bar-fill').style.width = pct + '%';
  if (allUnlocked) {
    document.getElementById('unlock-progress-title').textContent = 'All 10 interior styles unlocked!';
    document.getElementById('unlock-progress-note').textContent = 'You have created ' + houseCount + ' house designs. Every style is open in the Visualizer.';
  } else {
    var rem = 20 - houseCount;
    document.getElementById('unlock-progress-title').textContent = 'Create 20 house designs to unlock all interior styles.';
    document.getElementById('unlock-progress-note').textContent =
      '3 unlocked · 7 locked · ' + rem + ' more ' + (rem === 1 ? 'house' : 'houses') + ' to unlock the remaining styles.';
  }

  /* ---------------- Interior Style Selection ---------------- */
  var styleGrid = document.getElementById('style-grid');
  var styleImgs = Images.styles || {};
  var lockSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  styleGrid.innerHTML = STYLES.map(function (s) {
    var unlocked = isUnlocked(s.id);
    var kw = (s.keywords || []).slice(0, 3).map(function (k) {
      return '<span class="chip chip-outline">' + esc(k) + '</span>';
    }).join('');

    if (unlocked) {
      var media = styleImgs[s.id]
        ? UI.imgTag(styleImgs[s.id], s.name + ' interior design', s.id, 'living')
        : '<div class="render-wrap" role="img" aria-label="' + esc(s.name) + ' interior">' + UI.renderRoom('living', UI.defaultRoomState(s.id, 'living')) + '</div>';
      return '<a class="card card-hover style-card" href="visualizer.html?style=' + encodeURIComponent(s.id) + '" aria-label="Design in ' + esc(s.name) + ' style">' +
        '<div class="card-media">' + media +
        '<span class="badge-float">' + esc(s.name) + '</span></div>' +
        '<div class="card-body">' +
        '<h3 class="card-title">' + esc(s.name) + '</h3>' +
        (s.tagline ? '<p class="style-tagline">' + esc(s.tagline) + '</p>' : '') +
        '<p class="card-text">' + esc(s.description || '') + '</p>' +
        (kw ? '<div class="style-keywords">' + kw + '</div>' : '') +
        '<span class="link-arrow style-cta">Design in this style</span>' +
        '</div></a>';
    }

    // Locked style: blurred swatch placeholder & lock indicator, NO exterior/generated room photos
    var swatches = (s.swatch || ['#ccd5ae', '#e9edc9', '#fefae0', '#d4a373']).slice(0, 4).map(function (c) {
      return '<span style="background:' + esc(c) + '"></span>';
    }).join('');

    return '<div class="card style-card is-locked" role="button" tabindex="0" data-locked-style="' + esc(s.name) + '" aria-disabled="true" aria-label="' + esc(s.name) + ' style (Locked)">' +
      '<div class="style-locked-media">' +
      '<div class="style-locked-swatches" aria-hidden="true">' + swatches + '</div>' +
      '<div class="style-locked-overlay">' +
      '<span class="lock-badge">' + lockSvg + '</span>' +
      '<span class="lock-pill">Locked · 20 houses</span>' +
      '</div></div>' +
      '<div class="card-body">' +
      '<h3 class="card-title">' + esc(s.name) + '</h3>' +
      (s.tagline ? '<p class="style-tagline">' + esc(s.tagline) + '</p>' : '') +
      '<p class="card-text">' + esc(s.description || '') + '</p>' +
      (kw ? '<div class="style-keywords">' + kw + '</div>' : '') +
      '<span class="style-locked-hint">Create 20 house designs to unlock</span>' +
      '</div></div>';
  }).join('');
  UI.bindImageFallbacks(styleGrid);

  styleGrid.addEventListener('click', function (e) {
    var locked = e.target.closest('[data-locked-style]');
    if (!locked) return;
    var remLeft = Math.max(0, 20 - houseCount);
    UI.toast(locked.getAttribute('data-locked-style') + ' is locked. Create ' + remLeft + ' more house ' + (remLeft === 1 ? 'design' : 'designs') + ' to unlock all styles.', 'info');
  });
  styleGrid.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var locked = e.target.closest('[data-locked-style]');
    if (locked) { e.preventDefault(); locked.click(); }
  });

  /* ---------------- Browse for Inspiration (Unlocked styles only) ---------------- */
  var filterStyle = document.getElementById('filter-style');
  var filterRoom = document.getElementById('filter-room');
  var grid = document.getElementById('insp-grid');
  var countEl = document.getElementById('insp-count');
  var state = { style: 'all', room: 'all' };

  var unlockedStyles = STYLES.filter(function (s) { return isUnlocked(s.id); });

  function chip(group, value, label, pressed) {
    return '<button type="button" class="filter-chip" data-group="' + group + '" data-value="' + esc(value) + '" aria-pressed="' + (pressed ? 'true' : 'false') + '">' + esc(label) + '</button>';
  }
  filterStyle.insertAdjacentHTML('beforeend', chip('style', 'all', 'All', true) + unlockedStyles.map(function (s) { return chip('style', s.id, s.name, false); }).join(''));
  filterRoom.insertAdjacentHTML('beforeend', chip('room', 'all', 'All', true) + ROOMS.map(function (r) { return chip('room', r.id, r.name, false); }).join(''));

  var roomImgs = Images.rooms || {};
  var ROOM_TITLES = {
    living: 'Sunlit Living Lounge',
    kitchen: 'Culinary & Dining Space',
    bedroom: 'Restful Primary Suite',
    bathroom: 'Serene Bath Retreat'
  };

  var cards = [];
  var html = [];
  unlockedStyles.forEach(function (s) {
    ROOMS.forEach(function (r) {
      var roomPhoto = (roomImgs[s.id] && roomImgs[s.id][r.id]) || '';
      var title = s.name + ' ' + ROOM_TITLES[r.id];
      var media = roomPhoto
        ? UI.imgTag(roomPhoto, title + ' — ' + s.name + ' ' + r.name, s.id, r.id)
        : '<div class="render-wrap" role="img" aria-label="' + esc(title) + '">' + UI.renderRoom(r.id, UI.defaultRoomState(s.id, r.id)) + '</div>';
      html.push(
        '<article class="card card-hover insp-card" data-style="' + esc(s.id) + '" data-room="' + esc(r.id) + '">' +
        '<div class="card-media insp-media">' + media +
        '<span class="badge-float">' + esc(s.name) + '</span></div>' +
        '<div class="card-body insp-body">' +
        '<div><h3 class="insp-title">' + esc(title) + '</h3><p class="insp-room">' + esc(s.name) + ' · ' + esc(r.name) + '</p></div>' +
        '<a class="btn btn-secondary btn-sm" href="visualizer.html?style=' + encodeURIComponent(s.id) + '&room=' + encodeURIComponent(r.id) + '" aria-label="Try ' + esc(title) + '">Try look</a>' +
        '</div></article>'
      );
    });
  });
  grid.innerHTML = html.join('');
  UI.bindImageFallbacks(grid);
  cards = Array.prototype.slice.call(grid.querySelectorAll('.insp-card'));

  function applyFilters() {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = (state.style === 'all' || c.getAttribute('data-style') === state.style) &&
               (state.room === 'all' || c.getAttribute('data-room') === state.room);
      c.hidden = !ok;
      if (ok) shown++;
    });
    countEl.textContent = 'Showing ' + shown + ' of ' + cards.length + ' curated inspirations';
  }

  function onChip(e) {
    var btn = e.target.closest('.filter-chip');
    if (!btn) return;
    var group = btn.getAttribute('data-group');
    state[group] = btn.getAttribute('data-value');
    Array.prototype.forEach.call(document.querySelectorAll('.filter-chip[data-group="' + group + '"]'), function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    applyFilters();
  }
  filterStyle.addEventListener('click', onChip);
  filterRoom.addEventListener('click', onChip);
  applyFilters();
})();
