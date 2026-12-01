/* ==========================================================================
   NOWPAPS — the basket
   A working basket held in localStorage. There is no backend in this
   build and no payment, so the basket is a demonstration: the lines are
   real, the total is real, and the page says so.

   The count next to CART in the header is the one thing the live site
   does not have. It is here because a basket that cannot be seen from the
   page you are on is a basket you cannot check.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'nowpaps-cart';

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      return null;
    }
  }

  function write(lines) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(lines));
      return true;
    } catch (error) {
      return false;
    }
  }

  function money(pence) {
    return '£' + (pence / 100).toFixed(2).replace(/\.00$/, '');
  }

  function count() {
    var lines = read();
    if (!lines) return 0;
    return lines.reduce(function (sum, line) { return sum + line.quantity; }, 0);
  }

  function paintBadges() {
    var total = count();
    document.querySelectorAll('[data-cart-count]').forEach(function (badge) {
      badge.textContent = String(total);
      badge.hidden = total === 0;
    });
  }

  function add(item) {
    var lines = read();
    if (!lines) return false;
    var line = null;
    lines.forEach(function (entry) {
      if (entry.id === item.id) line = entry;
    });
    if (line) {
      line.quantity += 1;
    } else {
      line = {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        href: item.href,
        quantity: 1
      };
      lines.push(line);
    }
    var saved = write(lines);
    paintBadges();
    return saved;
  }

  function remove(id) {
    var lines = read();
    if (!lines) return false;
    var kept = lines.filter(function (entry) { return entry.id !== id; });
    var saved = write(kept);
    paintBadges();
    return saved;
  }

  function render(container, empty, error) {
    var lines = read();

    if (lines === null) {
      empty.hidden = true;
      error.hidden = false;
      return;
    }

    if (!lines.length) {
      empty.hidden = false;
      container.hidden = true;
      return;
    }

    empty.hidden = true;
    container.hidden = false;

    var list = container.querySelector('[data-cart-list]');
    var total = container.querySelector('[data-cart-total]');
    var note = container.querySelector('[data-cart-note]');
    list.textContent = '';

    var sum = 0;
    lines.forEach(function (line) {
      sum += line.price * line.quantity;

      var item = document.createElement('li');
      item.className = 'cart__line';

      var image = document.createElement('img');
      image.src = line.image;
      image.alt = line.name;
      image.width = 96;
      image.height = 96;

      var body = document.createElement('div');
      body.className = 'cart__line-body';

      var name = document.createElement('p');
      name.className = 'cart__line-name';
      name.textContent = line.name;

      var price = document.createElement('p');
      price.className = 'cart__line-price';
      price.textContent = line.quantity > 1
        ? line.quantity + ' x ' + money(line.price)
        : money(line.price);

      body.appendChild(name);
      body.appendChild(price);

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'cart__remove';
      remove.dataset.cartRemove = line.id;
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + line.name + ' from the basket');

      item.appendChild(image);
      item.appendChild(body);
      item.appendChild(remove);
      list.appendChild(item);
    });

    total.textContent = money(sum);
    note.textContent = lines.length + (lines.length === 1 ? ' item' : ' items');
  }

  function init() {
    // The storefront adds products to the grid as the page is scrolled, so
    // the handler sits on the document rather than on each button.
    document.addEventListener('click', function (event) {
      var button = event.target.closest('[data-cart-add]');
      if (!button) return;
      var item = {
        id: button.dataset.cartAdd,
        name: button.dataset.cartName,
        price: parseInt(button.dataset.cartPrice, 10),
        image: button.dataset.cartImage,
        href: button.dataset.cartHref
      };
      if (!add(item)) return;
      button.textContent = 'Added';
      window.setTimeout(function () { button.textContent = 'Add to Cart'; }, 1200);
    });

    var container = document.querySelector('[data-cart-lines]');
    if (container) {
      var empty = document.querySelector('[data-cart-empty]');
      var error = document.querySelector('[data-cart-error]');
      render(container, empty, error);
      container.addEventListener('click', function (event) {
        var button = event.target.closest('[data-cart-remove]');
        if (!button) return;
        remove(button.dataset.cartRemove);
        render(container, empty, error);
      });
    }

    paintBadges();
  }

  init();
})();
