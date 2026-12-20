/* ============================================================
   Pattern 06 — scroll-progress (engine)
   rAF-throttled scroll read: scaleX from 0 to 1 across the page.
   Transform-only (no layout reads on the bar itself), reads
   scrollY/innerHeight/scrollHeight once per frame while
   scrolling — same shape as the reference sites' loops
   (northlight: scrollY,H=innerHeight,Dh=documentElement.scrollHeight).
   ============================================================ */
(function () {
  'use strict';
  var bar = document.querySelector('.sprog span');
  if (!bar) return;

  var ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(y / max, 1) : 0;
    bar.style.transform = 'scaleX(' + p + ')';
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();
