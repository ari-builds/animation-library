/* ============================================================
   Pattern 17 — sticky-cta-bar (engine)
   Shows the dock once scrollY passes 70% of the viewport height
   (quadra: y > h*.7; meridian: y > H*.75 && !quoteInView), and
   hides it while any element matching data-dock-hide is on screen.
   rAF-throttled passive scroll listener; no scroll-jacking.
   ============================================================ */
(function () {
  'use strict';
  var dock = document.querySelector('[data-dock]');
  if (!dock) return;

  var hideSel = dock.getAttribute('data-dock-hide') || '';
  var hideEls = hideSel ? Array.prototype.slice.call(document.querySelectorAll(hideSel)) : [];
  var threshold = parseFloat(dock.getAttribute('data-dock-threshold') || '0.7');
  var ticking = false;

  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight * 0.92 && r.bottom > 80;
  }

  function update() {
    ticking = false;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var past = y > window.innerHeight * threshold;
    var hidden = hideEls.some(inView);
    dock.classList.toggle('show', past && !hidden);
  }

  function request() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
})();
