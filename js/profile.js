/* ==========================================================================
   macha — profile & settings (profile.html)
   ========================================================================== */
(function () {
  'use strict';
  var Macha = window.Macha || {};
  var Store = Macha.Store, UI = Macha.UI;
  if (!Store || !UI) return;
  var user = Store.requireAuth();
  if (!user) return;
  Macha.Nav.mount('profile');

  var Data = Macha.Data || {};
  var STYLES = Data.STYLES || [];
  var UNLOCKED_STARTERS = ['modern', 'contemporary', 'scandinavian'];
  function $(id) { return document.getElementById(id); }
  var esc = UI.escapeHtml;

  /* ---------------- Profile info ---------------- */
  function fillProfile() {
    user = Store.currentUser() || user;
    var initial = (String(user.name).trim().charAt(0) || 'M').toUpperCase();
    $('profile-avatar').textContent = initial;
    $('profile-avatar-lg').textContent = initial;
    $('profile-hero-name').textContent = user.name;
    $('profile-hero-email').textContent = user.email;
    $('profile-name').textContent = user.name;
    $('profile-email').textContent = user.email;
    $('info-name').textContent = user.name;
    $('info-email').textContent = user.email;
    $('info-id').textContent = user.id;
    var houses = Store.listHouses();
    var n = houses.length;
    $('profile-houses').textContent = String(n);
    $('profile-houses-label').textContent = n === 1 ? 'saved house' : 'saved houses';
    $('profile-since').textContent = UI.formatDate(user.createdAt) || '\u2014';
    document.title = user.name + ' — macha';

    var previewGrid = $('profile-preview-grid');
    if (previewGrid) {
      if (!n) {
        previewGrid.innerHTML =
          '<p class="muted" style="grid-column:1/-1;margin:0;">No saved houses yet. <a href="visualizer.html">Start designing your first house</a>.</p>';
      } else {
        previewGrid.innerHTML = houses.slice(0, 4).map(function (h) {
          var living = (h.rooms && h.rooms.living) || UI.defaultRoomState('modern', 'living');
          var stObj = Data.getStyle ? Data.getStyle(living.style) : null;
          return '<a class="card card-hover profile-preview-card" href="collection.html?saved=' + encodeURIComponent(h.id) + '">' +
            '<div class="render-box">' + UI.renderRoom('living', living) + '</div>' +
            '<div class="card-body"><h3 class="card-title" style="font-size:1.15rem;">' + esc(h.name) + '</h3>' +
            '<p class="muted" style="font-size:.82rem;margin:0;">' + esc(stObj ? stObj.name : (living.style || 'Custom')) + ' · 4 rooms</p></div></a>';
        }).join('');
      }
    }
  }
  fillProfile();

  /* ---------------- Tabs (hash-driven) ---------------- */
  var tabs = { profile: $('tab-profile'), settings: $('tab-settings') };
  var panels = { profile: $('panel-profile'), settings: $('panel-settings') };

  function show(which, focusTab) {
    if (!tabs[which]) which = 'profile';
    Object.keys(tabs).forEach(function (k) {
      var on = k === which;
      tabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[k].setAttribute('tabindex', on ? '0' : '-1');
      panels[k].hidden = !on;
    });
    if (focusTab) tabs[which].focus();
  }
  function fromHash() {
    var h = (location.hash || '').replace('#', '');
    show(h === 'settings' ? 'settings' : 'profile');
  }
  function go(which, focusTab) {
    if (location.hash !== '#' + which) {
      if (history.replaceState) { try { history.replaceState(null, '', '#' + which); } catch (e) { location.hash = which; } }
      else location.hash = which;
    }
    show(which, focusTab);
  }
  tabs.profile.addEventListener('click', function () { go('profile'); });
  tabs.settings.addEventListener('click', function () { go('settings'); });
  document.querySelector('.profile-tabs').addEventListener('keydown', function (e) {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) === -1) return;
    e.preventDefault();
    go(tabs.profile.getAttribute('aria-selected') === 'true' ? 'settings' : 'profile', true);
  });
  window.addEventListener('hashchange', fromHash);
  fromHash();

  UI.bindPasswordToggles(document);

  function setError(id, msg) {
    var input = $(id), err = $(id + '-error');
    var field = input && input.closest('.field');
    if (field) field.classList.toggle('has-error', !!msg);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }
  Array.prototype.forEach.call(document.querySelectorAll('#name-form input, #pw-form input'), function (i) {
    i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') setError(i.id, ''); });
  });

  /* ---------------- Display name ---------------- */
  $('set-name').value = user.name;
  $('name-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('set-name').value.trim();
    setError('set-name', '');
    if (name.length < 2) { setError('set-name', 'Name must be at least 2 characters.'); $('set-name').focus(); return; }
    if (name === user.name) { UI.toast('That\u2019s already your name.', 'info'); return; }
    var res = Store.updateProfile({ name: name });
    if (!res.ok) { setError('set-name', res.error); return; }
    fillProfile();
    Macha.Nav.mount('profile'); // refresh the initial + name in the navbar
    UI.toast('Display name updated.', 'success');
  });

  /* ---------------- Password ---------------- */
  $('pw-form').addEventListener('submit', function (e) {
    e.preventDefault();
    ['pw-current', 'pw-new', 'pw-confirm'].forEach(function (id) { setError(id, ''); });
    var cur = $('pw-current').value, nw = $('pw-new').value, cf = $('pw-confirm').value;
    var bad = false;
    if (!cur) { setError('pw-current', 'Please enter your current password.'); bad = true; }
    if (nw.length < 6) { setError('pw-new', 'New password must be at least 6 characters.'); bad = true; }
    else if (nw === cur) { setError('pw-new', 'Choose a password different from your current one.'); bad = true; }
    if (!cf) { setError('pw-confirm', 'Please confirm your new password.'); bad = true; }
    else if (cf !== nw) { setError('pw-confirm', 'Passwords don\u2019t match.'); bad = true; }
    if (bad) { var f = $('pw-form').querySelector('[aria-invalid="true"]'); if (f) f.focus(); return; }
    var res = Store.changePassword(cur, nw);
    if (!res.ok) {
      var target = res.field === 'new' ? 'pw-new' : 'pw-current';
      setError(target, res.error);
      $(target).focus();
      return;
    }
    $('pw-form').reset();
    UI.toast('Password updated.', 'success');
  });

  /* ---------------- Preferences ---------------- */
  var prefs = Store.getPrefs();
  var allUnlocked = Store.listHouses().length >= 20;
  var themeSel = $('pref-theme');
  if (themeSel) {
    themeSel.value = prefs.theme === 'sage' ? 'sage' : 'ivory';
    themeSel.addEventListener('change', function () {
      Store.setPrefs({ theme: themeSel.value });
      Macha.Nav.applyPrefs();
      UI.toast('Theme updated to ' + (themeSel.value === 'sage' ? 'Soft Sage' : 'Warm Ivory') + '.', 'success');
    });
  }

  var sel = $('pref-style');
  sel.innerHTML = STYLES.map(function (s) {
    var unlocked = allUnlocked || UNLOCKED_STARTERS.indexOf(s.id) !== -1;
    return '<option value="' + UI.escapeHtml(s.id) + '"' + (unlocked ? '' : ' disabled') + '>' +
      UI.escapeHtml(s.name) + (unlocked ? '' : ' (Locked — 20 houses)') + '</option>';
  }).join('');
  if (!STYLES.length) sel.innerHTML = '<option value="' + UI.escapeHtml(prefs.defaultStyle) + '">' + UI.escapeHtml(prefs.defaultStyle) + '</option>';
  sel.value = (allUnlocked || UNLOCKED_STARTERS.indexOf(prefs.defaultStyle) !== -1) ? prefs.defaultStyle : 'modern';
  $('pref-motion').checked = !!prefs.reduceMotion;
  $('pref-labels').checked = prefs.showLabels !== false;

  sel.addEventListener('change', function () {
    Store.setPrefs({ defaultStyle: sel.value });
    var s = Data.getStyle ? Data.getStyle(sel.value) : null;
    UI.toast('Default style set to ' + (s && s.name ? s.name : sel.value) + '.', 'success');
  });
  $('pref-motion').addEventListener('change', function (e) {
    Store.setPrefs({ reduceMotion: e.target.checked });
    Macha.Nav.applyPrefs();
    UI.toast(e.target.checked ? 'Motion reduced.' : 'Animations restored.', 'success');
  });
  $('pref-labels').addEventListener('change', function (e) {
    Store.setPrefs({ showLabels: e.target.checked });
    UI.toast(e.target.checked ? 'Option labels will be shown.' : 'Option labels hidden.', 'success');
  });

  /* ---------------- Logout ---------------- */
  $('logout-btn').addEventListener('click', function () {
    UI.confirm('You can log back in anytime \u2014 your houses will be right here.', {
      title: 'Log out of macha?', confirmText: 'Log out'
    }).then(function (ok) {
      if (!ok) return;
      Store.logout();
      location.href = 'index.html';
    });
  });

  // Profile card "Edit settings" link uses the hash -> hashchange handles it.
})();
