/* ============================================================
   Pattern 03 — stagger-grid (engine)
   Assigns --sgd (delay) to each child of [data-stagger], then
   reveals the container with the shared observer config.

   Options via data attributes:
     data-stagger        enable (required)
     data-step="55"      ms between children   (default 55, measured)
     data-base="250"     ms before the first child (default 250, measured)
     data-max="7"        cap the cascade at N steps (default 7)
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('a-on');

  var groups = document.querySelectorAll('[data-stagger]');
  if (!groups.length) return;

  groups.forEach(function (group) {
    if (group.dataset.staggerDone) return;
    group.dataset.staggerDone = '1';

    var step = parseInt(group.dataset.step || '55', 10);
    var base = parseInt(group.dataset.base || '250', 10);
    var max = parseInt(group.dataset.max || '7', 10);

    var kids = group.children;
    for (var i = 0; i < kids.length; i++) {
      var n = Math.min(i, max);
      kids[i].style.setProperty('--sgd', (base + n * step) + 'ms');
    }
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('on', entry.isIntersecting);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });

  groups.forEach(function (g) { io.observe(g); });
})();
