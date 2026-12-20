/* ============================================================
   Pattern 12 — reveal-cards (gate)
   Adds .a-on so the hover start state in snippet.css only exists
   when JavaScript runs. Hover/focus reveal is pure CSS; no
   scroll-jacking and no per-card listeners.
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  document.documentElement.classList.add('a-on');
})();
