/* ============================================================
   Pattern 19 — page-loader (engine)
   Removes the overlay after its CSS exit (1.95s) and unlocks
   scroll. If JS never runs, the CSS animation still lifts the
   sheet and pointer-events:none leaves the page usable.
   Demo replay button re-mounts the overlay; not part of the
   drop-in snippet behaviour.
   ============================================================ */
(function () {
  'use strict';
  var loader = document.querySelector('[data-loader]');
  if (!loader) return;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    loader.remove();
    return;
  }

  document.body.classList.add('a-loader-locked');

  function unlock() {
    document.body.classList.remove('a-loader-locked');
    if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
  }

  loader.addEventListener('animationend', function (e) {
    if (e.animationName === 'a-loader-out') unlock();
  });
  // Failsafe: never keep the page locked if animation events are skipped.
  window.setTimeout(unlock, 2400);

  // Demo-only: replay control (marked data-loader-replay in demo.html).
  var replay = document.querySelector('[data-loader-replay]');
  if (replay) {
    replay.addEventListener('click', function () {
      if (document.querySelector('[data-loader]')) return;
      var clone = document.createElement('div');
      clone.className = 'a-loader is-replay';
      clone.setAttribute('data-loader', '');
      clone.setAttribute('aria-hidden', 'true');
      clone.innerHTML = '<div class="a-loader-inner"><span class="a-loader-mark" aria-hidden="true"></span><span class="a-loader-word">Northline</span><span class="a-loader-line"><span></span></span></div>';
      document.body.appendChild(clone);
      document.body.classList.add('a-loader-locked');
      clone.addEventListener('animationend', function (e) {
        if (e.animationName === 'a-loader-out') {
          document.body.classList.remove('a-loader-locked');
          clone.remove();
        }
      });
      window.setTimeout(function () {
        document.body.classList.remove('a-loader-locked');
        if (clone.parentNode) clone.remove();
      }, 2400);
    });
  }
})();
