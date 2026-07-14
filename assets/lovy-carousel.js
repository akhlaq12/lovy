/* =====================================================================
   LOVY — Carousel
   Shared scroll-snap slider used by the product + testimonial sections.
   Progressive enhancement: the track is a native horizontal scroller and
   works without JS; this only wires the arrows + progress bar.
   ===================================================================== */
(function () {
  'use strict';
  if (window.__lovyCarouselInit) return; // guard against double <script> execution
  window.__lovyCarouselInit = true;

  function init(root) {
    if (!root || root.dataset.lovyCarouselReady === 'true') return;
    root.dataset.lovyCarouselReady = 'true';

    var track = root.querySelector('[data-lovy-carousel-track]');
    if (!track) return;
    var prev = root.querySelector('[data-lovy-carousel-prev]');
    var next = root.querySelector('[data-lovy-carousel-next]');
    var bar = root.querySelector('[data-lovy-carousel-bar]');
    var ticking = false;

    // Distance to scroll = first item width + column gap.
    function step() {
      var first = track.firstElementChild;
      if (!first) return track.clientWidth;
      var styles = getComputedStyle(track);
      var gap = parseInt(styles.columnGap || styles.gap, 10) || 24;
      return first.getBoundingClientRect().width + gap;
    }

    function update() {
      // READ phase — batch all layout reads first to avoid forced reflow.
      var scrollLeft = track.scrollLeft;
      var clientW = track.clientWidth;
      var scrollW = track.scrollWidth;
      var max = scrollW - clientW;
      var ratio = max > 0 ? scrollLeft / max : 0;
      var visible = scrollW > 0 ? clientW / scrollW : 1;
      // Keep the thumb a compact, clearly-travelling segment (never a near-full bar).
      var w = Math.max(0.18, Math.min(0.34, visible));
      // WRITE phase.
      if (bar) {
        bar.style.width = (w * 100).toFixed(2) + '%';
        bar.style.left = (ratio * (1 - w) * 100).toFixed(2) + '%';
      }
      if (prev) prev.disabled = scrollLeft <= 2;
      if (next) next.disabled = scrollLeft >= max - 2;
    }

    function schedule() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    }

    if (prev) prev.addEventListener('click', function () {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });
    if (next) next.addEventListener('click', function () {
      track.scrollBy({ left: step(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
  }

  function initAll(scope) {
    (scope || document).querySelectorAll('[data-lovy-carousel]').forEach(init);
  }

  if (document.readyState !== 'loading') initAll();
  else document.addEventListener('DOMContentLoaded', function () { initAll(); });

  // Shopify theme editor: re-init when a section is (re)loaded.
  document.addEventListener('shopify:section:load', function (e) { initAll(e.target); });
})();
