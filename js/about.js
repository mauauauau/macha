/* macha — about page (about.html) */
(function () {
  'use strict';
  var Macha = window.Macha || {};
  if (!Macha.Store) return;
  if (!Macha.Store.requireAuth()) return;
  Macha.Nav.mount('about');
})();
