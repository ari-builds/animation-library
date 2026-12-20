/* ============================================================
   Pattern 21 — slider-carousel (engine)
   Scroll-snap track + prev/next controls that scroll by one card
   width (gap included). Progress bar updates with transform:scaleX
   via a rAF-throttled passive scroll listener. Native touch swipe,
   no autoplay, no scroll-jacking. Buttons disable at the ends.
   ============================================================ */
(function () {
  'use strict';
  var roots = document.querySelectorAll('[data-carousel]');
  if (!roots.length) return;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  roots.forEach(function (root) {
    var track = root.querySelector('.a-carousel-track');
    var prev = root.querySelector('[data-carousel-prev]');
    var next = root.querySelector('[data-carousel-next]');
    var bar = root.querySelector('.a-carousel-progress span');
    if (!track) return;
    var items = Array.prototype.slice.call(track.querySelectorAll('.a-carousel-item'));

    function step() {
      if (!items.length) return track.clientWidth * 0.8;
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      // scroll by pages on wide screens, one card on phones
      var wide = window.matchMedia('(min-width: 900px)').matches;
      return wide ? track.clientWidth : items[0].getBoundingClientRect().width + gap;
    }

    function go(dir) {
      track.scrollBy({ left: dir * step(), behavior: reduced ? 'auto' : 'smooth' });
    }

    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });

    var ticking = false;
    function update() {
      ticking = false;
      var max = track.scrollWidth - track.clientWidth;
      var p = max > 0 ? track.scrollLeft / max : 0;
      p = Math.max(0, Math.min(1, p));
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft >= max - 2;
    }
    function request() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    track.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
  });
})();
