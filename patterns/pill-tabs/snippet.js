/* ============================================================
   Pattern 15 — pill-tabs (engine)
   Sets --n (tab count) and --i (active index) on the tablist so
   the pill slides with transform: translateX(i * 100%). Full
   ARIA tab pattern with arrow-key navigation and roving tabindex.
   ============================================================ */
(function () {
  'use strict';
  var roots = document.querySelectorAll('[data-tabs]');
  if (!roots.length) return;

  roots.forEach(function (root) {
    var tablist = root.querySelector('.a-tabs');
    if (!tablist) return;
    var btns = Array.prototype.slice.call(tablist.querySelectorAll('.a-tabs-btn'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('.a-tab-panel'));
    if (!btns.length) return;

    var pill = tablist.querySelector('.a-tabs-pill');
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'a-tabs-pill';
      pill.setAttribute('aria-hidden', 'true');
      tablist.insertBefore(pill, tablist.firstChild);
    }
    tablist.style.setProperty('--n', btns.length);

    if (!tablist.getAttribute('role')) tablist.setAttribute('role', 'tablist');

    function select(index, focus) {
      index = (index + btns.length) % btns.length;
      btns.forEach(function (btn, i) {
        var on = i === index;
        btn.classList.toggle('on', on);
        btn.setAttribute('aria-selected', String(on));
        btn.tabIndex = on ? 0 : -1;
        if (btn.id && panels[i]) panels[i].setAttribute('aria-labelledby', btn.id);
      });
      panels.forEach(function (panel, i) {
        if (i === index) {
          panel.hidden = false;
          // restart the entry animation
          panel.style.animation = 'none';
          void panel.offsetWidth;
          panel.style.animation = '';
        } else {
          panel.hidden = true;
        }
      });
      tablist.style.setProperty('--i', index);
      if (focus) btns[index].focus();
    }

    btns.forEach(function (btn, i) {
      if (!btn.id) btn.id = 'a-tab-' + Math.random().toString(36).slice(2, 8);
      btn.setAttribute('role', 'tab');
      if (!btn.hasAttribute('aria-controls')) {
        var panel = panels[i];
        if (panel) {
          if (!panel.id) panel.id = 'a-tabpanel-' + Math.random().toString(36).slice(2, 8);
          btn.setAttribute('aria-controls', panel.id);
        }
      }
      btn.addEventListener('click', function () { select(i, false); });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); select(i + 1, true); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); select(i - 1, true); }
        else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        else if (e.key === 'End') { e.preventDefault(); select(btns.length - 1, true); }
      });
    });

    panels.forEach(function (panel) {
      if (!panel.getAttribute('role')) panel.setAttribute('role', 'tabpanel');
      panel.tabIndex = 0;
    });

    var start = btns.findIndex(function (b) { return b.classList.contains('on'); });
    select(start < 0 ? 0 : start, false);
  });
})();
