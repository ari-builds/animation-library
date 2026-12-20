/* ============================================================
   Pattern 04 — clip-image-reveal (engine)
   Observer config measured from meridian/northlight:
   threshold .14, rootMargin '0px 0px -6% 0px'. Replays both ways.
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('a-on');

  var els = document.querySelectorAll('[data-clip]');
  if (!els.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('on', entry.isIntersecting);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });

  els.forEach(function (el) { io.observe(el); });
})();
