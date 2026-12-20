/* ============================================================
   Pattern 01 — scroll-reveal (engine)
   IntersectionObserver reveal that replays every time a section
   re-enters view, scrolling down AND back up.

   Measured config (source: northlight/meridian shipped JS):
   - threshold .14  (northlight: threshold:.14)
   - rootMargin '0px 0px -6% 0px'  (northlight/meridian)
   - fires while the element is still ~6% below the viewport edge,
     so the reveal plays early instead of after the element lands.

   Drop-in usage:
     <script src="snippet.js"></script>
     <h2 data-reveal>Title</h2>
     <div class="card" data-reveal style="--i:1">Card</div>
   ============================================================ */
(function () {
  'use strict';
  var docEl = document.documentElement;

  // Reduced motion or no IO support: skip entirely, content stays visible.
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  // Gate class: enables the hidden initial state in snippet.css.
  docEl.classList.add('a-on');

  var els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
      } else {
        // Remove on exit so the reveal replays on re-entry (both directions).
        entry.target.classList.remove('on');
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });

  els.forEach(function (el) { io.observe(el); });
})();
