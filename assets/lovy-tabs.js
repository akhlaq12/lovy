/* =====================================================================
   LOVY — Tabs
   Accessible tab switcher for the "Shop Best Products" section.
   Markup contract:
     [data-lovy-tabs]
       [role="tablist"] > button[role="tab"][data-lovy-tab][aria-controls="ID"]
       [role="tabpanel"][id="ID"][data-lovy-tab-panel]
   ===================================================================== */
(function () {
  'use strict';
  if (window.__lovyTabsInit) return; // guard against double <script> execution
  window.__lovyTabsInit = true;

  function init(root) {
    if (!root || root.dataset.lovyTabsReady === 'true') return;
    root.dataset.lovyTabsReady = 'true';

    var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-lovy-tab]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[data-lovy-tab-panel]'));
    if (!tabs.length) return;

    function activate(tab, focus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.tabIndex = selected ? 0 : -1;
      });
      var targetId = tab.getAttribute('aria-controls');
      panels.forEach(function (p) {
        p.hidden = p.id !== targetId;
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (e) {
        var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        var nextIndex = (i + dir + tabs.length) % tabs.length;
        activate(tabs[nextIndex], true);
      });
    });
  }

  function initAll(scope) {
    (scope || document).querySelectorAll('[data-lovy-tabs]').forEach(init);
  }

  if (document.readyState !== 'loading') initAll();
  else document.addEventListener('DOMContentLoaded', function () { initAll(); });
  document.addEventListener('shopify:section:load', function (e) { initAll(e.target); });
})();
