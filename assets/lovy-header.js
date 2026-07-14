/* =====================================================================
   LOVY — Header mobile drawer
   Toggles the off-canvas navigation on mobile, with a focus trap so
   keyboard focus stays inside the open drawer (WCAG 2.4.3).
   Markup contract:
     [data-lovy-drawer-open]    - hamburger button
     [data-lovy-drawer]         - the drawer element
     [data-lovy-drawer-close]   - close button
     [data-lovy-drawer-overlay] - backdrop
   ===================================================================== */
(function () {
  'use strict';
  if (window.__lovyHeaderInit) return; // guard against double <script> execution
  window.__lovyHeaderInit = true;

  var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function init(root) {
    if (!root || root.dataset.lovyHeaderReady === 'true') return;
    root.dataset.lovyHeaderReady = 'true';

    var openBtn = root.querySelector('[data-lovy-drawer-open]');
    var drawer = root.querySelector('[data-lovy-drawer]');
    if (!openBtn || !drawer) return;
    var closeBtn = drawer.querySelector('[data-lovy-drawer-close]');
    var overlay = root.querySelector('[data-lovy-drawer-overlay]');

    function trapFocus(e) {
      if (e.key !== 'Tab') return;
      var f = drawer.querySelectorAll(FOCUSABLE);
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function open() {
      drawer.classList.add('is-open');
      if (overlay) overlay.classList.add('is-open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.style.overflow = 'hidden';
      document.addEventListener('keydown', trapFocus);
      var firstLink = drawer.querySelector(FOCUSABLE);
      if (firstLink) firstLink.focus();
    }
    function close() {
      drawer.classList.remove('is-open');
      if (overlay) overlay.classList.remove('is-open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', trapFocus);
      openBtn.focus();
    }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (overlay) overlay.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });
  }

  function initAll(scope) {
    (scope || document).querySelectorAll('[data-lovy-header]').forEach(init);
  }

  if (document.readyState !== 'loading') initAll();
  else document.addEventListener('DOMContentLoaded', function () { initAll(); });
  document.addEventListener('shopify:section:load', function (e) { initAll(e.target); });
})();
