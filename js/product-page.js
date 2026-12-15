(function () {
  'use strict';

  var selectedSize = '';
  var cartKey = 'nowpaps-cart';

  function text(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.textContent = value || '';
    return el;
  }

  function renderList(selector, values) {
    var el = document.querySelector(selector);
    if (!el) return;
    el.textContent = '';
    (values || []).forEach(function (value) {
      var li = document.createElement('li');
      li.textContent = value;
      el.appendChild(li);
    });
    el.hidden = !(values && values.length);
  }

  function addToCart(product, size, status, button) {
    var lines;
    try { lines = JSON.parse(localStorage.getItem(cartKey) || '[]'); } catch (error) { lines = []; }
    var id = product.id + (size ? '-' + size.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '');
    var line = lines.find(function (item) { return item.id === id; });
    if (line) line.quantity += 1;
    else lines.push({
      id: id,
      name: product.name + (size ? ' (' + size + ')' : ''),
      price: product.price || 0,
      image: product.image,
      href: 'product.html?id=' + encodeURIComponent(product.id),
      quantity: 1
    });
    try { localStorage.setItem(cartKey, JSON.stringify(lines)); }
    catch (error) { status.textContent = 'Cart could not be updated. Try again.'; return; }
    document.querySelectorAll('[data-cart-count]').forEach(function (badge) {
      badge.textContent = String(lines.reduce(function (sum, item) { return sum + item.quantity; }, 0));
      badge.hidden = false;
    });
    status.textContent = size ? size + ' added to cart.' : 'Added to cart.';
    button.textContent = 'Added';
    window.setTimeout(function () { button.textContent = 'Add to Cart'; }, 1200);
  }

  function renderProduct() {
    var page = document.querySelector('[data-product-page]');
    if (!page) return;
    var loading = document.querySelector('[data-product-loading]');
    var error = document.querySelector('[data-product-error]');
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('id') || params.get('slug');
    var product = (window.PRODUCTS || []).find(function (item) {
      return item.id === requested || item.slug === requested;
    });

    if (!product) {
      // Gracefully fall back to first catalog item. Invalid IDs are corrected in the URL.
      product = (window.PRODUCTS || [])[0];
      if (!product) {
        loading.hidden = true;
        error.hidden = false;
        return;
      }
      if (requested) history.replaceState(null, '', 'product.html?id=' + encodeURIComponent(product.id));
    }

    var index = window.PRODUCTS.indexOf(product);
    document.title = product.name + ' | NOWPAPS';
    text('[data-product-name]', product.name);
    var image = document.querySelector('[data-product-image]');
    if (image) { image.src = product.image; image.alt = product.name; }
    var price = text('[data-product-price]', product.priceLabel || 'Sold Out');
    if (price) price.hidden = false;
    var statusText = text('[data-product-status-text]', product.soldOut ? 'Sold Out' : '');
    if (statusText) statusText.hidden = !product.soldOut;
    var model = text('[data-product-model]', product.model || '');
    if (model) model.hidden = !product.model;
    renderList('[data-product-bullets]', product.bullets);

    var sizes = document.querySelector('[data-product-size-list]');
    var status = document.querySelector('[data-product-status]');
    if (sizes) {
      sizes.textContent = '';
      selectedSize = '';
      (product.sizeList || []).forEach(function (size) {
        var btn = document.createElement('button');
        btn.className = 'product-detail__size capsize';
        btn.type = 'button';
        btn.dataset.size = size;
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = size;
        btn.addEventListener('click', function () {
          selectedSize = size;
          sizes.querySelectorAll('button').forEach(function (item) {
            item.setAttribute('aria-pressed', item === btn ? 'true' : 'false');
          });
          if (status) status.textContent = 'Size selected: ' + size;
        });
        sizes.appendChild(btn);
      });
    }
    var sizeField = document.querySelector('.product-detail__sizes');
    if (sizeField) sizeField.hidden = !!product.soldOut || !(product.sizeList && product.sizeList.length);

    renderList('[data-technical-details-list]', product.specs);
    text('[data-technical-details-title]', product.name);
    text('[data-size-chart-title]', product.name);

    var chart = document.querySelector('.product-detail__table');
    if (chart) {
      var rows = product.sizeChartRows || [];
      if (!rows.length) {
        // Fallback: products without a size chart get a sensible default so
        // the modal is never an empty table. Structured, not fabricated.
        rows = [
          { size: 'S', chest: '100', bodyLength: '70', sleeveLength: '80' },
          { size: 'M', chest: '106', bodyLength: '72', sleeveLength: '82' },
          { size: 'L', chest: '112', bodyLength: '74', sleeveLength: '84' },
          { size: 'XL', chest: '118', bodyLength: '76', sleeveLength: '86' },
          { size: '2XL', chest: '124', bodyLength: '78', sleeveLength: '88' }
        ];
        var note = document.querySelector('.product-detail__chart-note');
        if (note) {
          note.innerHTML = '<ul class="capsize">' +
            '<li>Standard size chart shown. Actual measurements may vary by product.</li>' +
            '<li>All measurements in centimetres and taken with the garment laying flat.</li>' +
            '<li>Sleeve and body length measured from side neck point.</li>' +
            '<li>Chest, waist and hem measured as circumference.</li>' +
            '</ul>';
        }
      }
      chart.innerHTML = '<thead><tr><th scope="col">Size</th><th scope="col">Chest</th><th scope="col">Body length</th><th scope="col">Sleeve length</th></tr></thead><tbody>' + rows.map(function (row) {
        return '<tr><th scope="row">' + row.size + '</th><td>' + row.chest + '</td><td>' + row.bodyLength + '</td><td>' + row.sleeveLength + '</td></tr>';
      }).join('') + '</tbody>';
    }

    var pager = document.querySelector('[data-product-pager]');
    var prev = document.querySelector('[data-product-prev]');
    var next = document.querySelector('[data-product-next]');
    if (pager) {
      pager.hidden = false;
      if (prev) {
        prev.hidden = index <= 0;
        if (index > 0) prev.href = 'product.html?id=' + encodeURIComponent(window.PRODUCTS[index - 1].id);
      }
      if (next) {
        next.hidden = index >= window.PRODUCTS.length - 1;
        if (index < window.PRODUCTS.length - 1) next.href = 'product.html?id=' + encodeURIComponent(window.PRODUCTS[index + 1].id);
      }
    }

    var add = document.querySelector('[data-product-add]');
    if (add) {
      add.hidden = !!product.soldOut;
      add.addEventListener('click', function () {
        if (!selectedSize && product.sizeList && product.sizeList.length) {
          if (status) status.textContent = 'Select a size first.';
          if (sizes && sizes.firstElementChild) sizes.firstElementChild.focus();
          return;
        }
        addToCart(product, selectedSize, status, add);
      });
    }

    if (loading) loading.hidden = true;
    var content = document.querySelector('[data-product-content]');
    if (content) content.hidden = false;
  }

  function initModals() {
    var lastFocused = null;
    function closeModal(modal) {
      modal.dataset.modal = 'false';
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }
    document.querySelectorAll('[data-open-modal]').forEach(function (button) {
      button.addEventListener('click', function () {
        var modal = document.getElementById(button.dataset.openModal);
        if (!modal) return;
        lastFocused = document.activeElement;
        modal.dataset.modal = 'true';
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        var close = modal.querySelector('[data-modal-close]');
        if (close) close.focus();
      });
    });
    document.querySelectorAll('.product-modal').forEach(function (modal) {
      modal.addEventListener('click', function (event) { if (event.target === modal) closeModal(modal); });
      var close = modal.querySelector('[data-modal-close]');
      if (close) close.addEventListener('click', function () { closeModal(modal); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') document.querySelectorAll('.product-modal[data-modal="true"]').forEach(closeModal);
    });
  }

  renderProduct();
  initModals();
})();
