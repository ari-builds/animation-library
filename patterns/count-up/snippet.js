/* ============================================================
   Pattern 07 — count-up (engine)
   Numbers tick from 0 to their target with an ease-out curve,
   triggered on first entry into view. Duration 1700ms measured
   from northlight's shipped counter (rAF, 1700ms). Replays on
   re-entry like every pattern (resets to 0 when scrolled away
   only if data-replay present; default counts once so figures
   stay settled when revisiting — set data-replay for demo/loop
   sections).

   Markup:
     <span data-count="380">0</span>          plain integer
     <span data-count="4.9" data-dec="1">0</span>   decimals
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    // Show final values immediately.
    document.querySelectorAll('[data-count]').forEach(function (el) {
      el.textContent = el.dataset.count;
    });
    return;
  }

  document.documentElement.classList.add('a-on');

  var DURATION = 1700; // ms — measured, northlight counter

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function run(el) {
    if (el._counting) return;
    el._counting = true;
    var target = parseFloat(el.dataset.count);
    var dec = parseInt(el.dataset.dec || '0', 10);
    var t0 = null;

    function frame(now) {
      if (t0 === null) t0 = now;
      var t = Math.min((now - t0) / DURATION, 1);
      var v = target * easeOutCubic(t);
      el.textContent = v.toFixed(dec);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = target.toFixed(dec);
        el._counting = false;
        el._done = true;
      }
    }
    requestAnimationFrame(frame);
  }

  function reset(el) {
    el._done = false;
    el.textContent = (0).toFixed(parseInt(el.dataset.dec || '0', 10));
  }

  var els = document.querySelectorAll('[data-count]');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        if (!entry.target._done || entry.target.hasAttribute('data-replay')) {
          if (entry.target.hasAttribute('data-replay')) reset(entry.target);
          run(entry.target);
        }
      } else if (entry.target.hasAttribute('data-replay')) {
        reset(entry.target);
      }
    });
  }, { threshold: 0.4, rootMargin: '0px 0px -6% 0px' }); // .4 so counting starts when the stat block is properly in view (meridian uses .4)

  els.forEach(function (el) { io.observe(el); });
})();
