/* ============================================================
   Pattern 02 — split-word-reveal (engine)
   Splits each [data-split] element's text into masked word spans,
   then reveals them with the shared observer (threshold .14,
   rootMargin '0px 0px -6% 0px' — measured config, see README).

   Safe by construction: the original text is preserved as a
   fallback and only replaced after we can build the spans.
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('a-on');

  var els = document.querySelectorAll('[data-split]');
  if (!els.length) return;

  els.forEach(function (el) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = '1';

    // Walk child nodes so inline markup (e.g. <em>) survives the split.
    var wordIndex = 0;
    var frag = document.createDocumentFragment();

    function splitText(node, target) {
      var parts = node.textContent.split(/(\s+)/);
      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          target.appendChild(document.createTextNode(' '));
          return;
        }
        var mask = document.createElement('span');
        mask.className = 'w';
        var inner = document.createElement('span');
        inner.style.setProperty('--i', wordIndex++);
        inner.textContent = part;
        mask.appendChild(inner);
        target.appendChild(mask);
      });
    }

    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {          // text node
        splitText(node, frag);
      } else if (node.nodeType === 1) {   // element: keep it, split inside
        var clone = node.cloneNode(false);
        splitText(node, clone);
        frag.appendChild(clone);
      } else {
        frag.appendChild(node.cloneNode(true));
      }
    });

    el.textContent = '';
    el.appendChild(frag);
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('on', entry.isIntersecting);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });

  els.forEach(function (el) { io.observe(el); });
})();
