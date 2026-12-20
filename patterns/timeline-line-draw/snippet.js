/* ============================================================
   Pattern 26 — timeline-line-draw (engine)
   IntersectionObserver threshold .2, rootMargin -8% bottom.
   Adds .on to [data-timeline] on entry and removes it on exit,
   so the line redraws and nodes repop every pass (down and up).
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  var lists = document.querySelectorAll('[data-timeline]');
  if (!lists.length) return;

  document.documentElement.classList.add('a-on');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('on');
      else entry.target.classList.remove('on');
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });

  lists.forEach(function (el) { io.observe(el); });
})();
