/* ==========================================================================
   macha — Macha.UI : toasts, styled confirm/prompt modals, helpers
   ========================================================================== */
(function (global) {
  'use strict';
  var Macha = global.Macha = global.Macha || {};
  var doc = global.document;

  var ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 11v6M12 7.2v.1"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 6.5v7M12 17.3v.1"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // ---------------- Toast ----------------
  var region = null;
  function getRegion() {
    if (region && doc.body.contains(region)) return region;
    region = doc.createElement('div');
    region.className = 'toast-region';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    doc.body.appendChild(region);
    return region;
  }
  function toast(message, type, duration) {
    type = type || 'info';
    var el = doc.createElement('div');
    el.className = 'toast ' + type;
    var icon = type === 'success' ? ICONS.check : type === 'error' ? ICONS.alert : ICONS.info;
    el.innerHTML = '<span class="toast-icon">' + icon + '</span><span class="toast-msg"></span>' +
      '<button type="button" class="toast-close" aria-label="Dismiss notification">×</button>';
    el.querySelector('.toast-msg').textContent = String(message);
    getRegion().appendChild(el);
    var timer;
    function dismiss() {
      clearTimeout(timer);
      el.classList.remove('is-visible');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    }
    el.querySelector('.toast-close').addEventListener('click', dismiss);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-visible'); }); });
    timer = setTimeout(dismiss, duration || 3600);
    return { dismiss: dismiss };
  }

  // ---------------- Modal core ----------------
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var openCount = 0;

  /**
   * openModal({content: html|Node, className, labelledBy, onClose, dismissible})
   * Returns {backdrop, modal, close(result)}.
   */
  function openModal(opts) {
    opts = opts || {};
    var previouslyFocused = doc.activeElement;
    var backdrop = doc.createElement('div');
    backdrop.className = 'modal-backdrop';
    var modal = doc.createElement('div');
    modal.className = 'modal ' + (opts.className || '');
    modal.setAttribute('role', opts.role || 'dialog');
    modal.setAttribute('aria-modal', 'true');
    if (opts.labelledBy) modal.setAttribute('aria-labelledby', opts.labelledBy);
    if (opts.label) modal.setAttribute('aria-label', opts.label);
    if (typeof opts.content === 'string') modal.innerHTML = opts.content;
    else if (opts.content) modal.appendChild(opts.content);
    if (opts.closeButton !== false) {
      var x = doc.createElement('button');
      x.type = 'button';
      x.className = 'modal-close';
      x.setAttribute('aria-label', 'Close dialog');
      x.innerHTML = ICONS.close;
      x.addEventListener('click', function () { close(null); });
      modal.insertBefore(x, modal.firstChild);
    }
    backdrop.appendChild(modal);
    doc.body.appendChild(backdrop);
    openCount++;
    doc.body.classList.add('modal-open');

    var closed = false;
    function onKey(e) {
      if (e.key === 'Escape' && opts.dismissible !== false) { e.stopPropagation(); close(null); }
      else if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(modal.querySelectorAll(FOCUSABLE), function (n) { return n.offsetParent !== null; });
        if (!f.length) { e.preventDefault(); return; }
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    function close(result) {
      if (closed) return;
      closed = true;
      doc.removeEventListener('keydown', onKey, true);
      backdrop.classList.remove('is-open');
      openCount = Math.max(0, openCount - 1);
      if (!openCount) doc.body.classList.remove('modal-open');
      setTimeout(function () { if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop); }, 240);
      if (previouslyFocused && previouslyFocused.focus) { try { previouslyFocused.focus(); } catch (e) { /* noop */ } }
      if (opts.onClose) opts.onClose(result);
    }
    doc.addEventListener('keydown', onKey, true);
    backdrop.addEventListener('mousedown', function (e) {
      if (e.target === backdrop && opts.dismissible !== false) close(null);
    });
    requestAnimationFrame(function () {
      backdrop.classList.add('is-open');
      var target = modal.querySelector('[data-autofocus]') || modal.querySelector(FOCUSABLE);
      if (target) target.focus();
    });
    return { backdrop: backdrop, modal: modal, close: close };
  }

  var dialogSeq = 0;
  function confirmDialog(message, options) {
    options = options || {};
    var id = 'mdlg-' + (++dialogSeq);
    return new Promise(function (resolve) {
      var html =
        '<h2 class="modal-title" id="' + id + '">' + escapeHtml(options.title || 'Are you sure?') + '</h2>' +
        '<p class="modal-text">' + escapeHtml(message || '') + '</p>' +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn-ghost" data-act="cancel">' + escapeHtml(options.cancelText || 'Cancel') + '</button>' +
        '<button type="button" class="btn ' + (options.danger ? 'btn-danger' : 'btn-primary') + '" data-act="ok" data-autofocus>' +
        escapeHtml(options.confirmText || 'Confirm') + '</button></div>';
      var m = openModal({
        content: html, labelledBy: id, role: 'alertdialog',
        onClose: function (r) { resolve(r === true); }
      });
      m.modal.querySelector('[data-act="cancel"]').addEventListener('click', function () { m.close(false); });
      m.modal.querySelector('[data-act="ok"]').addEventListener('click', function () { m.close(true); });
    });
  }

  function promptDialog(message, options) {
    options = options || {};
    var id = 'mdlg-' + (++dialogSeq);
    return new Promise(function (resolve) {
      var html =
        '<form novalidate>' +
        '<h2 class="modal-title" id="' + id + '">' + escapeHtml(options.title || 'Enter a value') + '</h2>' +
        (message ? '<p class="modal-text">' + escapeHtml(message) + '</p>' : '') +
        '<div class="field"><label class="sr-only" for="' + id + '-in">' + escapeHtml(options.label || options.title || 'Value') + '</label>' +
        '<input class="input" id="' + id + '-in" type="text" maxlength="' + (options.maxLength || 60) + '" autocomplete="off" data-autofocus>' +
        '<div class="field-error" aria-live="polite"></div></div>' +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn-ghost" data-act="cancel">' + escapeHtml(options.cancelText || 'Cancel') + '</button>' +
        '<button type="submit" class="btn btn-primary">' + escapeHtml(options.confirmText || 'Save') + '</button></div></form>';
      var m = openModal({
        content: html, labelledBy: id,
        onClose: function (r) { resolve(typeof r === 'string' ? r : null); }
      });
      var input = m.modal.querySelector('input');
      var err = m.modal.querySelector('.field-error');
      input.value = options.value || '';
      setTimeout(function () { input.select(); }, 30);
      m.modal.querySelector('[data-act="cancel"]').addEventListener('click', function () { m.close(null); });
      m.modal.querySelector('form').addEventListener('submit', function (e) {
        e.preventDefault();
        var v = input.value.trim();
        if (options.required !== false && !v) {
          err.textContent = 'Please enter a value.';
          input.parentNode.classList.add('has-error');
          input.focus();
          return;
        }
        m.close(v);
      });
    });
  }

  // ---------------- Helpers ----------------
  function formatDate(iso, withTime) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var o = { year: 'numeric', month: 'long', day: 'numeric' };
    if (withTime) { o.hour = 'numeric'; o.minute = '2-digit'; }
    try { return d.toLocaleDateString(undefined, o); } catch (e) { return d.toDateString(); }
  }

  /** Safe wrapper around Macha.Renderer.renderRoom — never throws. */
  function renderRoom(roomId, roomState, opts) {
    try {
      if (Macha.Renderer && typeof Macha.Renderer.renderRoom === 'function') {
        return Macha.Renderer.renderRoom(roomId, roomState || {}, opts) || '';
      }
    } catch (e) {
      if (global.console) console.warn('[macha] render failed', roomId, e);
    }
    return '<div class="render-wrap" aria-hidden="true"></div>';
  }

  /** Default room state for a style/room pair (uses Macha.Data when available). */
  function defaultRoomState(styleId, roomId) {
    var sel = {};
    try {
      if (Macha.Data && Macha.Data.defaultSelections) sel = Macha.Data.defaultSelections(styleId, roomId) || {};
    } catch (e) { sel = {}; }
    return { style: styleId, selections: sel };
  }

  /**
   * Build an <img> markup string with a data-fallback marker. Call
   * UI.bindImageFallbacks(root) afterwards to wire the onerror handlers
   * (keeps markup free of inline JS).
   */
  function imgTag(src, alt, styleId, roomId, extraClass) {
    return '<img src="' + escapeHtml(src || '') + '" alt="' + escapeHtml(alt || '') + '" decoding="async"' +
      (extraClass ? ' class="' + escapeHtml(extraClass) + '"' : '') +
      ' data-fb-style="' + escapeHtml(styleId || '') + '" data-fb-room="' + escapeHtml(roomId || 'living') + '">';
  }
  function swapForRender(img) {
    if (!img || !img.parentNode || img.getAttribute('data-fb-done')) return;
    img.setAttribute('data-fb-done', '1');
    var style = img.getAttribute('data-fb-style') || 'modern';
    var room = img.getAttribute('data-fb-room') || 'living';
    var fallbackSrc = 'assets/images/' + (['modern', 'contemporary', 'scandinavian'].indexOf(style) !== -1 ? style : 'modern') + '-' + room + '.jpg';
    if (img.getAttribute('src') !== fallbackSrc) {
      img.src = fallbackSrc;
      return;
    }
    var wrap = doc.createElement('div');
    wrap.className = 'render-wrap img-fallback';
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', img.getAttribute('alt') || 'Room preview');
    wrap.innerHTML = renderRoom(room, defaultRoomState(style, room));
    img.parentNode.replaceChild(wrap, img);
  }
  function bindImageFallbacks(root) {
    var imgs = (root || doc).querySelectorAll('img[data-fb-room]:not([data-fb-bound])');
    Array.prototype.forEach.call(imgs, function (img) {
      img.setAttribute('data-fb-bound', '1');
      if (!img.getAttribute('src')) { swapForRender(img); return; }
      img.addEventListener('error', function () { swapForRender(img); });
    });
  }

  /** Fade-in-on-scroll for elements with .reveal */
  function reveal(root) {
    var els = (root || doc).querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in global)) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.08 });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  /** Wire show/hide password buttons: <button class="password-toggle" data-target="id"> */
  function bindPasswordToggles(root) {
    Array.prototype.forEach.call((root || doc).querySelectorAll('.password-toggle'), function (btn) {
      if (btn.getAttribute('data-bound')) return;
      btn.setAttribute('data-bound', '1');
      btn.innerHTML = ICONS.eye;
      btn.setAttribute('aria-label', 'Show password');
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', function () {
        var input = doc.getElementById(btn.getAttribute('data-target'));
        if (!input) return;
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
        btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      });
    });
  }

  function setYear() {
    Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', setYear); else setYear();

  Macha.UI = {
    toast: toast,
    confirm: confirmDialog,
    prompt: promptDialog,
    escapeHtml: escapeHtml,
    openModal: openModal,
    formatDate: formatDate,
    renderRoom: renderRoom,
    defaultRoomState: defaultRoomState,
    imgTag: imgTag,
    bindImageFallbacks: bindImageFallbacks,
    reveal: reveal,
    bindPasswordToggles: bindPasswordToggles,
    icons: ICONS
  };
})(window);
