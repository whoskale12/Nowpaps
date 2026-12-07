(function () {
  'use strict';

  var selectedSize = '';
  var buttons = document.querySelectorAll('[data-size]');
  var statusById = document.getElementById('product-status');
  var lastFocused = null;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      selectedSize = button.dataset.size;
      buttons.forEach(function (item) {
        item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
      });
      if (statusById) statusById.textContent = 'Size selected: ' + selectedSize;
    });
  });

  /* --- Modals: Technical Details / Size Chart --------------------------- */

  function openModal(modal) {
    lastFocused = document.activeElement;
    modal.dataset.modal = 'true';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var close = modal.querySelector('[data-modal-close]');
    if (close) close.focus();
  }

  function closeModal(modal) {
    modal.dataset.modal = 'false';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (button) {
    button.addEventListener('click', function () {
      var modal = document.getElementById(button.dataset.openModal);
      if (modal) openModal(modal);
    });
  });

  document.querySelectorAll('.product-modal').forEach(function (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal(modal);
    });
    var close = modal.querySelector('[data-modal-close]');
    if (close) close.addEventListener('click', function () { closeModal(modal); });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('.product-modal[data-modal="true"]').forEach(closeModal);
  });

  /* --- Add to cart ------------------------------------------------------- */

  var addButton = document.querySelector('[data-product-add]');
  if (addButton) {
    addButton.addEventListener('click', function () {
      if (!selectedSize) {
        if (statusById) statusById.textContent = 'Select a size first.';
        buttons[0]?.focus();
        return;
      }
      var lines;
      try { lines = JSON.parse(localStorage.getItem('nowpaps-cart') || '[]'); } catch (error) { lines = []; }
      var id = 'dnscafruwia0-' + selectedSize.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      var existing = lines.find(function (line) { return line.id === id; });
      if (existing) existing.quantity += 1;
      else lines.push({
        id: id,
        name: 'NOWPAPS AVIREX JACKET BLACK (' + selectedSize + ')',
        price: 129500,
        image: 'assets/images/product/product-nowpaps-avirex-jacket-black.jpg',
        href: 'product-avirex.html',
        quantity: 1
      });
      localStorage.setItem('nowpaps-cart', JSON.stringify(lines));
      document.querySelectorAll('[data-cart-count]').forEach(function (badge) {
        badge.textContent = String(lines.reduce(function (sum, line) { return sum + line.quantity; }, 0));
        badge.hidden = false;
      });
      if (statusById) statusById.textContent = selectedSize + ' added to cart.';
      addButton.textContent = 'Added';
      window.setTimeout(function () { addButton.textContent = 'Add to Cart'; }, 1200);
    });
  }
})();
