/* ============================================================
   Pattern 16 — before-after (engine)
   Pointer drag + keyboard slider. Sets --p (percent) on the root;
   CSS clips the after layer and positions the handle. Works with
   mouse, pen and touch (touch-action: pan-y keeps vertical scroll).
   ============================================================ */
(function () {
  'use strict';
  var roots = document.querySelectorAll('[data-ba]');
  if (!roots.length) return;

  roots.forEach(function (root) {
    var handle = root.querySelector('.a-ba-handle');
    if (!handle) return;
    var p = parseFloat(handle.getAttribute('aria-valuenow'));
    if (isNaN(p)) p = 50;

    function render(value) {
      p = Math.max(0, Math.min(100, value));
      root.style.setProperty('--p', p + '%');
      handle.setAttribute('aria-valuenow', Math.round(p));
      handle.setAttribute('aria-valuetext', Math.round(p) + '% before, ' + Math.round(100 - p) + '% after');
    }

    function fromEvent(e) {
      var r = root.getBoundingClientRect();
      if (!r.width) return p;
      return ((e.clientX - r.left) / r.width) * 100;
    }

    var dragging = false;
    var activeId = null;

    root.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      activeId = e.pointerId;
      if (root.setPointerCapture) {
        try { root.setPointerCapture(e.pointerId); } catch (err) {}
      }
      render(fromEvent(e));
      e.preventDefault();
    });

    root.addEventListener('pointermove', function (e) {
      if (!dragging || (activeId !== null && e.pointerId !== activeId)) return;
      render(fromEvent(e));
    });

    function stop(e) {
      if (!dragging) return;
      dragging = false;
      activeId = null;
      if (root.releasePointerCapture && e && e.pointerId !== undefined) {
        try { root.releasePointerCapture(e.pointerId); } catch (err) {}
      }
    }
    root.addEventListener('pointerup', stop);
    root.addEventListener('pointercancel', stop);
    root.addEventListener('lostpointercapture', function () { dragging = false; activeId = null; });

    handle.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); render(p - step); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); render(p + step); }
      else if (e.key === 'Home') { e.preventDefault(); render(0); }
      else if (e.key === 'End') { e.preventDefault(); render(100); }
    });

    render(p);
  });
})();
