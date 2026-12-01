/* ==========================================================================
   NOWPAPS — the mobile menu
   A frosted panel over the page. It opens from the MENU button, closes
   from the CLOSE button, a click outside or Escape, traps focus while it
   is open and gives the focus back to the button that opened it.
   ========================================================================== */
(function () {
  'use strict';

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function init() {
    var overlay = document.querySelector('[data-menu]');
    var openButton = document.querySelector('[data-menu-open]');
    var closeButton = document.querySelector('[data-menu-close]');
    if (!overlay || !openButton) return;

    var lastFocus = null;

    function close() {
      overlay.dataset.open = 'false';
      overlay.setAttribute('aria-hidden', 'true');
      openButton.setAttribute('aria-expanded', 'false');
      openButton.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
      // The CSS slides the header pill up and out of the way while the
      // menu is open, and the overlay's own CLOSE button takes its slot.
      document.body.removeAttribute('data-menu-is-open');
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    }

    function open() {
      lastFocus = document.activeElement;
      overlay.dataset.open = 'true';
      overlay.setAttribute('aria-hidden', 'false');
      openButton.setAttribute('aria-expanded', 'true');
      openButton.setAttribute('aria-label', 'Close menu');
      document.body.style.overflow = 'hidden';
      document.body.setAttribute('data-menu-is-open', 'true');
      if (closeButton) closeButton.focus();
    }

    openButton.setAttribute('aria-expanded', 'false');
    openButton.addEventListener('click', open);
    closeButton && closeButton.addEventListener('click', close);
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) close();
    });
    document.addEventListener('keydown', function (event) {
      if (overlay.dataset.open !== 'true') return;
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab') return;
      var focusable = Array.prototype.slice.call(overlay.querySelectorAll(FOCUSABLE));
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  init();
})();
