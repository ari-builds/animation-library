/* ============================================================
   Pattern 23 — typewriter-reveal (engine)
   Splits [data-typewriter] text into per-character spans with a
   shared 0.85s delay spread (lead .2s, char .3s / .42s transitions,
   total ~1.35s). The original string is kept in aria-label and the
   spans are aria-hidden so screen readers hear one clean sentence.
   IntersectionObserver (.14 / -6%) toggles .on for down + up replay.
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  var els = document.querySelectorAll('[data-typewriter]');
  if (!els.length) return;

  document.documentElement.classList.add('a-on');

  els.forEach(function (el) {
    var text = (el.getAttribute('data-text') || el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    el.classList.add('a-tw');
    el.setAttribute('aria-label', text);
    el.textContent = '';

    var inner = document.createElement('span');
    inner.className = 'a-tw-inner';
    inner.setAttribute('aria-hidden', 'true');

    var spread = 850; // ms from first to last character
    var last = Math.max(1, text.length - 1);
    var words = text.split(' ');
    var pos = 0;
    words.forEach(function (word, wi) {
      var wordEl = document.createElement('span');
      wordEl.className = 'a-tw-word';
      for (var c = 0; c < word.length; c++) {
        var ch = document.createElement('span');
        ch.className = 'a-tw-ch';
        ch.textContent = word[c];
        ch.style.setProperty('--d', Math.round(200 + (pos / last) * spread) + 'ms');
        wordEl.appendChild(ch);
        pos++;
      }
      inner.appendChild(wordEl);
      if (wi < words.length - 1) {
        inner.appendChild(document.createTextNode(' '));
        pos++;
      }
    });
    var caret = document.createElement('span');
    caret.className = 'a-tw-caret';
    caret.setAttribute('aria-hidden', 'true');
    inner.appendChild(caret);
    el.appendChild(inner);
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('on');
      else entry.target.classList.remove('on');
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });

  els.forEach(function (el) { io.observe(el); });
})();
