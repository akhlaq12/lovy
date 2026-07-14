/* =====================================================================
   LOVY — Countdown
   Drives the announcement-bar sale timer.
   Markup contract:
     [data-lovy-countdown]
       [data-deadline-ts="<unix seconds>"]  (preferred: absolute instant,
          resolved in the STORE timezone by Liquid so all visitors match)
       [data-deadline="YYYY-MM-DDTHH:MM"]    (fallback, parsed as local time)
       [data-cd="hours"] [data-cd="mins"] [data-cd="secs"]
   Optional data-expire-hide="true" hides the whole bar when it ends.
   ===================================================================== */
(function () {
  'use strict';
  if (window.__lovyCountdownInit) return; // guard against double <script> execution
  window.__lovyCountdownInit = true;

  var timers = []; // { el, id } — tracked so we can clear on section unload

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function resolveDeadline(el) {
    var ts = parseInt(el.getAttribute('data-deadline-ts'), 10);
    if (!isNaN(ts) && ts > 0) return ts * 1000;
    var str = el.getAttribute('data-deadline');
    var d = str ? new Date(str).getTime() : NaN;
    return isNaN(d) ? null : d;
  }

  function init(el) {
    if (!el || el.dataset.lovyCountdownReady === 'true') return;
    el.dataset.lovyCountdownReady = 'true';

    var deadline = resolveDeadline(el);
    if (deadline == null) return; // no/invalid date -> leave static markup

    var hEl = el.querySelector('[data-cd="hours"]');
    var mEl = el.querySelector('[data-cd="mins"]');
    var sEl = el.querySelector('[data-cd="secs"]');
    var id;

    function tick() {
      var diff = deadline - Date.now();
      if (diff <= 0) {
        if (hEl) hEl.textContent = '00';
        if (mEl) mEl.textContent = '00';
        if (sEl) sEl.textContent = '00';
        clearInterval(id);
        if (el.getAttribute('data-expire-hide') === 'true') {
          var host = el.closest('[data-lovy-announcement]') || el;
          host.hidden = true;
        }
        return;
      }
      if (hEl) hEl.textContent = pad(Math.floor(diff / 3600000));
      if (mEl) mEl.textContent = pad(Math.floor((diff % 3600000) / 60000));
      if (sEl) sEl.textContent = pad(Math.floor((diff % 60000) / 1000));
    }

    tick();
    id = setInterval(tick, 1000);
    timers.push({ el: el, id: id });
  }

  function initAll(scope) {
    (scope || document).querySelectorAll('[data-lovy-countdown]').forEach(init);
  }

  // Theme editor: clear any timers whose element left the DOM on section reload/removal.
  function cleanup() {
    timers = timers.filter(function (t) {
      if (!document.contains(t.el)) { clearInterval(t.id); return false; }
      return true;
    });
  }

  if (document.readyState !== 'loading') initAll();
  else document.addEventListener('DOMContentLoaded', function () { initAll(); });
  document.addEventListener('shopify:section:load', function (e) { cleanup(); initAll(e.target); });
  document.addEventListener('shopify:section:unload', cleanup);
})();
