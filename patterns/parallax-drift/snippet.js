/* ============================================================
   Pattern 09 — parallax-drift (engine)
   Background/media layers drift slower than the page as you
   scroll. Transform-only, rAF-throttled, one read per frame.
   Shape matches the reference rAF loops (quadra:
   scrollY,h=innerHeight,p=clamp(y/(h*.85),0,1); 14/48 teardown
   sites parallax their hero backgrounds this way).

   Markup:
     <section class="psec">
       <div class="psec-bg" data-parallax="0.18"></div>
       <div class="wrap">…content…</div>
     </section>
   data-parallax = drift factor; 0.18 ≈ background crawls at ~82%
   of scroll speed. Content is never parallaxed (readability).
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return; // static backgrounds under reduced motion

  var layers = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (!layers.length) return;

  var vh = window.innerHeight;
  var ticking = false;

  function measure() {
    vh = window.innerHeight;
  }

  function update() {
    ticking = false;
    var vc = window.scrollY + vh / 2; // viewport center in page coords
    for (var i = 0; i < layers.length; i++) {
      var el = layers[i];
      var rect = el.parentElement.getBoundingClientRect(); // host section
      if (rect.bottom < -200 || rect.top > vh + 200) continue; // offscreen: skip
      var center = rect.top + rect.height / 2 + window.scrollY;
      var p = (center - vc) / (vh / 2);            // -1 (below) … 1 (above)
      p = Math.max(-1.2, Math.min(1.2, p));        // clamp like quadra
      var speed = parseFloat(el.dataset.parallax) || 0.15;
      var px = p * speed * 200;                    // max drift in px
      el.style.transform = 'translate3d(0,' + px.toFixed(1) + 'px,0)';
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); onScroll(); }, { passive: true });
  measure();
  update();

  // keep in sync when images/fonts change layout heights
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(onScroll);
    document.querySelectorAll('.psec, [data-parallax]').forEach(function (el) { ro.observe(el); });
  }
})();
