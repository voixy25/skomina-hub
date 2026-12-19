(function () {
  'use strict';

  // Choose the source before the parser reaches the image, so the static mark never flashes.
  var source = document.currentScript.previousElementSibling;
  var key = 'ds-reveal-seen';
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  try {
    if (window.localStorage.getItem(key) === '1') return;
    window.localStorage.setItem(key, '1');
  } catch (error) {
    // When storage is unavailable, keep the static mark on every visit.
    return;
  }

  source.parentElement.addEventListener('error', function () {
    source.remove();
  }, { capture: true, once: true });
  source.removeAttribute('media');
})();
