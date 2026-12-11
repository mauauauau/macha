/* ==========================================================================
   macha — Macha.Nav : shared top navigation
   Usage: Macha.Nav.mount('home' | 'visualizer' | 'collection' | 'about' | 'profile')
   Renders into <header id="site-nav"></header>
   ========================================================================== */
(function (global) {
  'use strict';
  var Macha = global.Macha = global.Macha || {};
  var doc = global.document;

  var LINKS = [
    { key: 'home', label: 'Home', href: 'home.html' },
    { key: 'visualizer', label: 'Visualizer', href: 'visualizer.html' },
    { key: 'collection', label: 'Collection', href: 'collection.html' },
    { key: 'about', label: 'About', href: 'about.html' }
  ];

  var IC = {
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>'
  };

  function initial(name) {
    var n = String(name || '').trim();
    return n ? n.charAt(0).toUpperCase() : 'M';
  }

  function applyPrefs() {
    try {
      var p = Macha.Store && Macha.Store.getPrefs ? Macha.Store.getPrefs() : null;
      doc.documentElement.classList.toggle('reduce-motion', !!(p && p.reduceMotion));
      doc.documentElement.classList.toggle('theme-sage', !!(p && p.theme === 'sage'));
    } catch (e) { /* noop */ }
  }

  function mount(activeKey) {
    applyPrefs();
    var host = doc.getElementById('site-nav');
    if (!host) return;
    var esc = (Macha.UI && Macha.UI.escapeHtml) || function (s) { return String(s); };
    var user = Macha.Store ? Macha.Store.currentUser() : null;
    if (!user) return; // page will redirect via requireAuth

    var linksHtml = LINKS.map(function (l) {
      var active = l.key === activeKey;
      return '<a class="nav-link' + (active ? ' is-active' : '') + '" href="' + l.href + '"' +
        (active ? ' aria-current="page"' : '') + '>' + l.label + '</a>';
    }).join('');

    host.innerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<nav class="nav" aria-label="Primary">' +
      '<div class="nav-inner">' +
      '<a class="nav-logo" href="home.html" aria-label="macha home">macha<span class="dot">.</span></a>' +
      '<div class="nav-links" id="nav-links">' + linksHtml + '</div>' +
      '<div class="nav-right">' +
      '<div class="profile">' +
      '<button type="button" class="profile-btn' + (activeKey === 'profile' ? ' is-active' : '') + '" id="profile-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="profile-menu" aria-label="Account menu for ' + esc(user.name) + '">' +
      esc(initial(user.name)) + '</button>' +
      '<div class="profile-menu" id="profile-menu" role="menu" aria-labelledby="profile-btn">' +
      '<div class="profile-menu-head"><span class="avatar-sm" aria-hidden="true">' + esc(initial(user.name)) + '</span>' +
      '<div><div class="profile-menu-name">' + esc(user.name) + '</div><div class="profile-menu-email">' + esc(user.email) + '</div></div></div>' +
      '<a class="profile-menu-item" role="menuitem" href="profile.html#profile" data-tab="profile">' + IC.user + 'Profile</a>' +
      '<a class="profile-menu-item" role="menuitem" href="profile.html#settings" data-tab="settings">' + IC.settings + 'Settings</a>' +
      '<div class="profile-menu-sep" role="separator"></div>' +
      '<button type="button" class="profile-menu-item danger" role="menuitem" id="nav-logout">' + IC.logout + 'Log out</button>' +
      '</div></div>' +
      '<button type="button" class="nav-burger" id="nav-burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links"><span></span></button>' +
      '</div></div></nav>';

    var btn = doc.getElementById('profile-btn');
    var menu = doc.getElementById('profile-menu');
    var burger = doc.getElementById('nav-burger');
    var links = doc.getElementById('nav-links');
    var items = function () { return menu.querySelectorAll('[role="menuitem"]'); };

    function setMenu(open, focusFirst) {
      menu.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && focusFirst) { var it = items(); if (it.length) it[0].focus(); }
    }
    function setLinks(open) {
      links.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !menu.classList.contains('is-open');
      setLinks(false);
      setMenu(open, open && e.detail === 0); // keyboard activation -> focus first item
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setMenu(true, true); }
    });
    menu.addEventListener('keydown', function (e) {
      var it = Array.prototype.slice.call(items());
      var i = it.indexOf(doc.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); it[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); it[it.length - 1].focus(); }
      else if (e.key === 'Tab') { setMenu(false); }
    });
    // close menu after following a same-page hash link (profile.html#settings while on profile)
    Array.prototype.forEach.call(menu.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(false);
      setLinks(!links.classList.contains('is-open'));
    });
    doc.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && e.target !== btn) setMenu(false);
      if (!links.contains(e.target) && !burger.contains(e.target)) setLinks(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (menu.classList.contains('is-open')) { setMenu(false); btn.focus(); }
      if (links.classList.contains('is-open')) { setLinks(false); burger.focus(); }
    });
    global.addEventListener('resize', function () {
      if (global.innerWidth >= 820) setLinks(false);
    });

    doc.getElementById('nav-logout').addEventListener('click', function () {
      Macha.Store.logout();
      global.location.href = 'index.html';
    });
  }

  Macha.Nav = { mount: mount, applyPrefs: applyPrefs };
})(window);
