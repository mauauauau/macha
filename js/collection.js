/* ==========================================================================
   macha — collection page logic (collection.html)
   ========================================================================== */
(function () {
  'use strict';
  var Macha = window.Macha || {};
  var Store = Macha.Store, UI = Macha.UI;
  if (!Store || !UI) return;
  var user = Store.requireAuth();
  if (!user) return;
  Macha.Nav.mount('collection');

  var esc = UI.escapeHtml;
  var Data = Macha.Data || {};
  var DEFAULT_ROOMS = [
    { id: 'living', name: 'Living Room', categories: [] },
    { id: 'kitchen', name: 'Kitchen & Dining', categories: [] },
    { id: 'bedroom', name: 'Bedroom', categories: [] },
    { id: 'bathroom', name: 'Bathroom', categories: [] }
  ];
  var ROOMS = (Data.ROOMS && Data.ROOMS.length) ? Data.ROOMS : DEFAULT_ROOMS;

  var grid = document.getElementById('house-grid');
  var countEl = document.getElementById('collection-count');

  function styleName(id) {
    try { var s = Data.getStyle && Data.getStyle(id); if (s && s.name) return s.name; } catch (e) { /* noop */ }
    return id ? String(id).charAt(0).toUpperCase() + String(id).slice(1) : 'Unstyled';
  }
  function optionName(styleId, roomId, catId, optId) {
    if (!optId) return '\u2014';
    try {
      var o = Data.getOption && Data.getOption(styleId, roomId, catId, optId);
      if (o && o.name) return o.name;
    } catch (e) { /* noop */ }
    return String(optId).replace(/[-_]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }
  function roomState(house, roomId) {
    var r = house && house.rooms && house.rooms[roomId];
    return r && typeof r === 'object' ? r : null;
  }
  function renderRoomFor(house, roomId) {
    var st = roomState(house, roomId);
    if (!st) return '<div class="render-wrap room-missing"><span>Not designed</span></div>';
    return UI.renderRoom(roomId, st);
  }

  var params = new URLSearchParams(location.search);
  var savedId = params.get('saved');

  /* ---------------- Grid ---------------- */
  function render() {
    var houses = Store.listHouses();
    countEl.innerHTML = houses.length
      ? '<span class="serif">' + houses.length + '</span> ' + (houses.length === 1 ? 'house' : 'houses')
      : '';

    if (!houses.length) {
      grid.classList.add('is-empty');
      grid.innerHTML =
        '<div class="empty-state">' +
        '<svg class="empty-art" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M18 56L60 22l42 34"/><path d="M28 48v50h64V48"/><path d="M50 98V72h20v26"/>' +
        '<path d="M84 18c4 2 6 6 5 11-5 0-9-3-10-8 1-2 3-3 5-3z" fill="var(--c-sage)"/><path d="M86 30c-2 6-1 11 2 15"/>' +
        '<circle cx="60" cy="54" r="5" fill="var(--c-sand)"/></svg>' +
        '<h3>Your collection is waiting</h3>' +
        '<p>You haven\u2019t saved a house yet. Pick a style for each room, play with wallpapers, floors and furniture, then save your first house here.</p>' +
        '<a class="btn btn-primary btn-lg" href="visualizer.html">Start Designing</a>' +
        '</div>';
      return;
    }
    grid.classList.remove('is-empty');

    grid.innerHTML = houses.map(function (h) {
      var thumbs = ROOMS.map(function (r) {
        return '<div class="house-thumb" data-room="' + esc(r.id) + '">' + renderRoomFor(h, r.id) + '</div>';
      }).join('');
      var seen = {};
      var chips = ROOMS.map(function (r) {
        var st = roomState(h, r.id);
        if (!st || !st.style || seen[st.style]) return '';
        seen[st.style] = 1;
        return '<span class="chip">' + esc(styleName(st.style)) + '</span>';
      }).join('');
      var completedCount = ROOMS.filter(function (r) { return !!roomState(h, r.id); }).length;
      var updated = h.updatedAt && h.updatedAt !== h.createdAt
        ? '<span class="house-updated">Edited ' + esc(UI.formatDate(h.updatedAt)) + '</span>' : '';
      return '<article class="card house-card" data-id="' + esc(h.id) + '" id="house-' + esc(h.id) + '">' +
        '<button type="button" class="house-thumbs" data-act="view" aria-label="View ' + esc(h.name) + '">' + thumbs + '</button>' +
        '<div class="card-body house-body">' +
        '<h2 class="house-name">' + esc(h.name) + '</h2>' +
        '<p class="house-date"><span>' + completedCount + ' of ' + ROOMS.length + ' rooms</span><time datetime="' + esc(h.createdAt) + '">Saved ' + esc(UI.formatDate(h.createdAt)) + '</time>' + updated + '</p>' +
        '<div class="house-chips">' + chips + '</div>' +
        '<div class="house-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-act="view">View</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="rename">Rename</button>' +
        '<button type="button" class="btn btn-ghost btn-sm house-delete" data-act="delete">Delete</button>' +
        '</div></div></article>';
    }).join('');
  }

  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var card = btn.closest('.house-card');
    if (!card) return;
    var id = card.getAttribute('data-id');
    var act = btn.getAttribute('data-act');
    if (act === 'view') openDetail(id);
    else if (act === 'rename') rename(id);
    else if (act === 'delete') remove(id);
  });

  function rename(id) {
    var h = Store.getHouse(id);
    if (!h) return;
    UI.prompt('Give this house a name that feels like home.', { title: 'Rename house', value: h.name, confirmText: 'Save name', label: 'House name' })
      .then(function (name) {
        if (name == null || name === h.name) return;
        var res = Store.renameHouse(id, name);
        if (res.ok) { UI.toast('Renamed to \u201C' + name + '\u201D', 'success'); render(); }
        else UI.toast(res.error || 'Could not rename house.', 'error');
      });
  }

  function remove(id, after) {
    var h = Store.getHouse(id);
    if (!h) return Promise.resolve(false);
    return UI.confirm('\u201C' + h.name + '\u201D and all four of its rooms will be permanently removed from your collection.', {
      title: 'Delete this house?', confirmText: 'Delete house', danger: true
    }).then(function (ok) {
      if (!ok) return false;
      var card = document.getElementById('house-' + id);
      var finish = function () {
        Store.deleteHouse(id);
        render();
        UI.toast('\u201C' + h.name + '\u201D was deleted.', 'info');
        if (after) after();
      };
      if (card && !document.documentElement.classList.contains('reduce-motion')) {
        card.classList.add('is-removing');
        setTimeout(finish, 280);
      } else finish();
      return true;
    });
  }

  /* ---------------- Detail modal ---------------- */
  function openDetail(id) {
    var h = Store.getHouse(id);
    if (!h) { UI.toast('That house could not be found.', 'error'); render(); return; }
    var titleId = 'detail-title-' + h.id;
    var rooms = ROOMS.map(function (r) {
      var st = roomState(h, r.id);
      var cats = (r.categories || []);
      var sel = (st && st.selections) || {};
      var list;
      if (!st) list = '<p class="muted">This room hasn\u2019t been designed yet.</p>';
      else {
        // categories from data, plus any extra keys stored in selections
        var catList = cats.slice();
        Object.keys(sel).forEach(function (k) {
          if (!catList.some(function (c) { return c.id === k; })) catList.push({ id: k, label: k.charAt(0).toUpperCase() + k.slice(1) });
        });
        var finishes = (st && st.finishes) || {};
        list = '<dl class="detail-list">' + catList.map(function (c) {
          var baseName = optionName(st.style, r.id, c.id, sel[c.id]);
          var fin = finishes[c.id] && finishes[c.id].name ? (' (' + finishes[c.id].name + ')') : '';
          return '<div><dt>' + esc(c.label) + '</dt><dd>' + esc(baseName + fin) + '</dd></div>';
        }).join('') + '</dl>';
      }
      return '<section class="detail-room">' +
        '<div class="render-box detail-render">' + renderRoomFor(h, r.id) + '</div>' +
        '<div class="detail-room-body">' +
        '<div class="detail-room-head"><h3>' + esc(r.name) + '</h3>' +
        (st && st.style ? '<span class="chip chip-caramel">' + esc(styleName(st.style)) + '</span>' : '') + '</div>' +
        list + '</div></section>';
    }).join('');

    var content =
      '<div class="detail">' +
      '<header class="detail-head">' +
      '<span class="eyebrow">House details</span>' +
      '<h2 class="modal-title" id="' + titleId + '">' + esc(h.name) + '</h2>' +
      '<p class="muted detail-meta">Created ' + esc(UI.formatDate(h.createdAt, true)) +
      (h.updatedAt && h.updatedAt !== h.createdAt ? ' · Last edited ' + esc(UI.formatDate(h.updatedAt, true)) : '') + '</p>' +
      '<div class="detail-actions">' +
      '<a class="btn btn-primary" href="visualizer.html?house=' + encodeURIComponent(h.id) + '">Edit in Visualizer</a>' +
      '<button type="button" class="btn btn-ghost" data-d="rename">Rename</button>' +
      '<button type="button" class="btn btn-ghost house-delete" data-d="delete">Delete</button>' +
      '</div></header>' +
      '<div class="detail-rooms">' + rooms + '</div>' +
      '</div>';

    var m = UI.openModal({ content: content, className: 'modal-lg', labelledBy: titleId });
    m.modal.querySelector('[data-d="rename"]').addEventListener('click', function () {
      UI.prompt('Give this house a name that feels like home.', { title: 'Rename house', value: h.name, confirmText: 'Save name', label: 'House name' })
        .then(function (name) {
          if (name == null || name === h.name) return;
          var res = Store.renameHouse(h.id, name);
          if (res.ok) {
            h.name = res.house.name;
            m.modal.querySelector('#' + titleId).textContent = h.name;
            UI.toast('Renamed to \u201C' + h.name + '\u201D', 'success');
            render();
          } else UI.toast(res.error || 'Could not rename house.', 'error');
        });
    });
    m.modal.querySelector('[data-d="delete"]').addEventListener('click', function () {
      remove(h.id, function () { m.close(); });
    });
  }

  render();

  if (savedId) {
    var card = document.getElementById('house-' + savedId);
    var saved = Store.getHouse(savedId);
    if (saved) UI.toast('Saved! \u201C' + saved.name + '\u201D is now in your collection.', 'success', 4500);
    if (card) {
      card.classList.add('is-highlight');
      setTimeout(function () {
        try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { card.scrollIntoView(); }
      }, 150);
      setTimeout(function () { card.classList.remove('is-highlight'); }, 4200);
    }
    // clean the URL so refreshes don't re-toast
    if (window.history && history.replaceState) {
      try { history.replaceState(null, '', location.pathname); } catch (e) { /* file:// may block */ }
    }
  }
})();
