/* ============================================================
   Pattern 24 — stat-bars (engine)
   IntersectionObserver threshold .3, rootMargin -10% bottom
   (northlight calculator uses .3; northlight/meridian reveals -6%).
   Adds .on when the stats card enters and removes it when it
   leaves, so the bars regrow on every pass down and back up.
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  var sets = document.querySelectorAll('[data-stats]');
  if (!sets.length) return;

  document.documentElement.classList.add('a-on');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('on');
      else entry.target.classList.remove('on');
    });
  }, { threshold: 0.3, rootMargin: '0px 0px -10% 0px' });

  sets.forEach(function (el) { io.observe(el); });
})();
