/* ============================================================
   Pattern 18 — nav-scroll-state (engine)
   Toggles .solid when scrollY passes 80px (rAF-throttled passive
   listener). Mobile menu: aria-expanded, body scroll lock, Escape
   closes and returns focus (winflowai nav.js behaviour).
   ============================================================ */
(function () {
  'use strict';
  var nav = document.querySelector('[data-nav]');
  if (!nav) return;

  var ticking = false;
  var solidAt = parseFloat(nav.getAttribute('data-solid-at') || '80');

  function update() {
    ticking = false;
    nav.classList.toggle('solid', window.pageYOffset > solidAt);
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  update();

  var burger = nav.querySelector('.a-nav-burger');
  var menu = document.querySelector('[data-nav-menu]');
  if (!burger || !menu) return;
  var links = Array.prototype.slice.call(menu.querySelectorAll('a'));

  function setOpen(open, refocus) {
    nav.classList.toggle('menu-open', open);
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('a-nav-locked', open);
    if (open) {
      var first = links[0];
      if (first) window.setTimeout(function () { first.focus(); }, 60);
    } else if (refocus) {
      burger.focus();
    }
  }

  burger.addEventListener('click', function () {
    setOpen(!menu.classList.contains('open'), false);
  });
  links.forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) setOpen(false, true);
  });
})();
