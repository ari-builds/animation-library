/* ============================================================
   Pattern 14 — accordion (engine)
   Progressive enhancement: without JS every panel is open.
   Adds .a-acc-ready, then wires buttons, aria-expanded and
   optional single-open mode via data-single on the container.
   Measured timing lives in snippet.css (.6s var(--ease)).
   ============================================================ */
(function () {
  'use strict';
  var lists = document.querySelectorAll('[data-accordion]');
  if (!lists.length) return;

  lists.forEach(function (list) {
    var items = Array.prototype.slice.call(list.querySelectorAll('.a-acc-item'));
    if (!items.length) return;
    var single = list.hasAttribute('data-single');

    items.forEach(function (item) {
      var btn = item.querySelector('.a-acc-btn');
      var panel = item.querySelector('.a-acc-panel');
      if (!btn || !panel) return;
      if (!panel.id) panel.id = 'a-acc-panel-' + Math.random().toString(36).slice(2, 8);
      btn.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'region');

      function setOpen(open) {
        item.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
      }

      setOpen(item.classList.contains('open'));

      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('open');
        if (single && willOpen) {
          items.forEach(function (other) {
            if (other === item) return;
            other.classList.remove('open');
            var ob = other.querySelector('.a-acc-btn');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          });
        }
        setOpen(willOpen);
      });
    });

    list.classList.add('a-acc-ready');
  });
})();
