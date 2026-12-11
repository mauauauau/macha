/* ==========================================================================
   macha — landing page logic (index.html)
   ========================================================================== */
(function () {
  'use strict';
  var Macha = window.Macha || {};
  var Store = Macha.Store, UI = Macha.UI;
  if (!Store || !UI) return;

  Macha.Nav && Macha.Nav.applyPrefs && Macha.Nav.applyPrefs();

  var esc = UI.escapeHtml;
  var Images = Macha.Images || {};
  var Data = Macha.Data || {};

  function styleName(id) {
    try { var s = Data.getStyle && Data.getStyle(id); if (s && s.name) return s.name; } catch (e) { /* noop */ }
    return id ? id.charAt(0).toUpperCase() + id.slice(1) : '';
  }
  function roomName(id) {
    try { var r = Data.getRoom && Data.getRoom(id); if (r && r.name) return r.name; } catch (e) { /* noop */ }
    var map = { living: 'Living Room', kitchen: 'Kitchen & Dining', bedroom: 'Bedroom', bathroom: 'Bathroom' };
    return map[id] || id || '';
  }

  /* ---------------- Hero background ---------------- */
  (function hero() {
    var heroEl = document.querySelector('.hero');
    var img = document.getElementById('hero-img');
    if (!img || !heroEl) return;
    var src = Images.hero || 'assets/images/hero.jpg';
    img.addEventListener('error', function () { heroEl.classList.add('hero-noimg'); });
    img.src = src;
  })();

  /* ---------------- Intro visual (two framed rooms) ---------------- */
  (function introVisual() {
    var a = document.querySelector('.intro-frame-a');
    var b = document.querySelector('.intro-frame-b');
    if (!a || !b) return;
    var styles = Images.styles || {};
    a.innerHTML = UI.imgTag(styles.scandinavian, 'Scandinavian living room', 'scandinavian', 'living');
    b.innerHTML = UI.imgTag(styles.contemporary, 'Contemporary living room', 'contemporary', 'living');
    UI.bindImageFallbacks(document.getElementById('intro-visual'));
  })();

  /* ---------------- Community gallery ---------------- */
  (function gallery() {
    var host = document.getElementById('community-gallery');
    if (!host) return;
    var items = (Images.inspirations || []).slice(0, 6);
    var tallIdx = {};
    host.innerHTML = items.map(function (it, idx) {
      var title = it.title || (styleName(it.style) + ' ' + roomName(it.room).toLowerCase());
      var media = it.src
        ? UI.imgTag(it.src, title + ' — ' + styleName(it.style) + ' ' + roomName(it.room), it.style, it.room)
        : '<div class="render-wrap" role="img" aria-label="' + esc(title) + '">' + UI.renderRoom(it.room, UI.defaultRoomState(it.style, it.room)) + '</div>';
      return '<figure class="gallery-card reveal' + (tallIdx[idx] ? ' is-tall' : '') + '">' +
        '<div class="gallery-media">' + media + '</div>' +
        '<figcaption class="gallery-info">' +
        '<p class="gallery-title">' + esc(title) + '</p>' +
        '<div class="gallery-tags"><span class="chip chip-caramel">' + esc(styleName(it.style)) + '</span>' +
        '<span class="chip">' + esc(roomName(it.room)) + '</span></div>' +
        '</figcaption></figure>';
    }).join('');
    UI.bindImageFallbacks(host);
  })();

  /* ---------------- Auth tabs ---------------- */
  var tabs = { login: document.getElementById('tab-login'), signup: document.getElementById('tab-signup') };
  var panels = { login: document.getElementById('panel-login'), signup: document.getElementById('panel-signup') };
  var tabList = document.querySelector('.auth-tabs');

  function selectTab(which, focus) {
    ['login', 'signup'].forEach(function (k) {
      var on = k === which;
      tabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
      tabs[k].setAttribute('tabindex', on ? '0' : '-1');
      panels[k].hidden = !on;
    });
    tabList.setAttribute('data-active', which);
    if (focus === 'tab') tabs[which].focus();
    else if (focus === 'field') {
      var first = panels[which].querySelector('input');
      if (first) { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }
    }
  }
  tabs.login.addEventListener('click', function () { selectTab('login'); });
  tabs.signup.addEventListener('click', function () { selectTab('signup'); });
  tabList.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab(tabs.login.getAttribute('aria-selected') === 'true' ? 'signup' : 'login', 'tab');
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-switch]'), function (b) {
    b.addEventListener('click', function () { selectTab(b.getAttribute('data-switch'), 'field'); });
  });
  // Links that jump to the auth section with a preferred tab
  Array.prototype.forEach.call(document.querySelectorAll('[data-auth-tab]'), function (a) {
    a.addEventListener('click', function () {
      selectTab(a.getAttribute('data-auth-tab'));
      setTimeout(function () { selectTab(a.getAttribute('data-auth-tab'), 'field'); }, 650);
    });
  });
  if (location.hash === '#signup') selectTab('signup');

  UI.bindPasswordToggles(document);

  /* ---------------- Validation helpers ---------------- */
  function setError(inputId, msg) {
    var input = document.getElementById(inputId);
    var err = document.getElementById(inputId + '-error');
    if (!input) return;
    var field = input.closest('.field');
    if (field) field.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg || '';
  }
  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll('input'), function (i) { setError(i.id, ''); });
    var m = form.querySelector('.form-message');
    if (m) { m.textContent = ''; m.classList.remove('success'); }
  }
  function focusFirstError(form) {
    var f = form.querySelector('[aria-invalid="true"]');
    if (f) f.focus();
  }
  // Clear a field's error as the user types
  Array.prototype.forEach.call(document.querySelectorAll('#login-form input, #signup-form input'), function (i) {
    i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') setError(i.id, ''); });
  });

  /* ---------------- Login (mockup — any submission enters as Abcde Jkmn) ---------------- */
  var loginForm = document.getElementById('login-form');
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors(loginForm);
    var email = document.getElementById('login-email').value.trim();
    var res = Store.enterMockupAccount(email);
    var m = document.getElementById('login-message');
    m.classList.add('success');
    m.textContent = 'Welcome, ' + res.user.name.split(' ')[0] + '! Entering your studio\u2026';
    setTimeout(function () { location.href = 'home.html'; }, 350);
  });

  /* ---------------- Sign up (mockup — any submission enters as Abcde Jkmn) ---------------- */
  var signupForm = document.getElementById('signup-form');
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors(signupForm);
    var email = document.getElementById('signup-email').value.trim();
    var res = Store.enterMockupAccount(email);
    var m = document.getElementById('signup-message');
    m.classList.add('success');
    m.textContent = 'Welcome, ' + res.user.name.split(' ')[0] + '! Setting up your studio\u2026';
    setTimeout(function () { location.href = 'home.html'; }, 350);
  });

  UI.reveal(document);
})();
