/* ============================================================
   Pattern 20 — cursor-follower (engine)
   Only runs on (hover: hover) and (pointer: fine) with motion
   allowed. The dot tracks instantly; the ring interpolates at
   0.18 per frame. rAF loop pauses when the pointer leaves the
   window or when idle. Ring grows over interactive elements.
   ============================================================ */
(function () {
  'use strict';
  if (!window.matchMedia) return;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return;

  var dot = document.createElement('div');
  var ring = document.createElement('div');
  dot.className = 'a-cursor-dot';
  ring.className = 'a-cursor-ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.appendChild(ring);
  document.body.appendChild(dot);

  var targetX = -100, targetY = -100;
  var ringX = -100, ringY = -100;
  var dotX = -100, dotY = -100;
  var raf = null;
  var visible = false;
  var interactiveSel = 'a, button, [role="button"], input, select, textarea, [data-cursor]';

  function tick() {
    // dot catches up almost instantly; ring trails behind
    dotX += (targetX - dotX) * 0.55;
    dotY += (targetY - dotY) * 0.55;
    ringX += (targetX - ringX) * 0.16;
    ringY += (targetY - ringY) * 0.16;
    dot.style.transform = 'translate3d(' + dotX.toFixed(2) + 'px,' + dotY.toFixed(2) + 'px,0)';
    ring.style.transform = 'translate3d(' + ringX.toFixed(2) + 'px,' + ringY.toFixed(2) + 'px,0)';
    var moving = Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2 ||
                 Math.abs(targetX - dotX) > 0.2 || Math.abs(targetY - dotY) > 0.2;
    raf = moving && visible ? window.requestAnimationFrame(tick) : null;
  }
  function kick() {
    if (!raf && visible) raf = window.requestAnimationFrame(tick);
  }

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    targetX = e.clientX;
    targetY = e.clientY;
    if (!visible) {
      visible = true;
      document.documentElement.classList.add('a-cursor-on');
      dotX = ringX = targetX;
      dotY = ringY = targetY;
    }
    var el = e.target;
    var hit = el && el.closest ? el.closest(interactiveSel) : null;
    document.documentElement.classList.toggle('a-cursor-active', !!hit);
    kick();
  }, { passive: true });

  window.addEventListener('pointerdown', function () {
    if (visible) document.documentElement.classList.add('a-cursor-down');
  });
  window.addEventListener('pointerup', function () {
    document.documentElement.classList.remove('a-cursor-down');
  });

  document.addEventListener('pointerleave', function () {
    visible = false;
    document.documentElement.classList.remove('a-cursor-on');
  });
  window.addEventListener('blur', function () {
    visible = false;
    document.documentElement.classList.remove('a-cursor-on');
  });
})();
