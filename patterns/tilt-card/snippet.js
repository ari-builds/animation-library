/* ============================================================
   Pattern 27 — tilt-card (engine)
   Fine pointers with motion allowed only. On pointermove over a
   card, computes x/y in -0.5..0.5 and sets:
     --ry = x * 14deg   --rx = -y * 14deg
   matching quadra's shipped pointermove formula
   (rotateY(x*14deg) rotateX(-y*14deg) translateZ(10px)).
   Glare offset --gx/--gy = x*2 / y*2. Resets on pointerleave/blur.
   ============================================================ */
(function () {
  'use strict';
  if (!window.matchMedia) return;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduced) return;

  var cards = document.querySelectorAll('.a-tilt-card');
  if (!cards.length) return;

  cards.forEach(function (card) {
    var raf = null;
    var lastX = 0, lastY = 0;

    function apply() {
      raf = null;
      var r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var x = (lastX - r.left) / r.width - 0.5;
      var y = (lastY - r.top) / r.height - 0.5;
      x = Math.max(-0.5, Math.min(0.5, x));
      y = Math.max(-0.5, Math.min(0.5, y));
      card.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
      card.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg');
      card.style.setProperty('--gx', (x * 2).toFixed(3));
      card.style.setProperty('--gy', (y * 2).toFixed(3));
    }

    card.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      card.classList.add('is-tilting');
      if (!raf) raf = window.requestAnimationFrame(apply);
    });

    function reset() {
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--gx', '0');
      card.style.setProperty('--gy', '0');
    }
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);

    var link = card.querySelector('a');
    if (link) {
      link.addEventListener('focus', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    }
  });

  window.addEventListener('blur', function () {
    cards.forEach(function (card) {
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
})();
