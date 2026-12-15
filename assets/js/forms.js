/* ==========================================================================
   NOWPAPS — the forms
   The mailing list form in the footer, the grid and list switch on the
   list pages, and the Load More button on the advice page.

   The mailing list is a simulation: there is no backend in this build, so
   the form reports that it accepted the address and says so in the code
   as well as in the status line.
   ========================================================================== */
(function () {
  'use strict';

  function initMailForms() {
    document.querySelectorAll('[data-mail-form]').forEach(function (form) {
      var input = form.querySelector('input[type="email"]');
      var consent = form.querySelector('input[type="checkbox"]');
      var submit = form.querySelector('button[type="submit"]');
      var status = form.querySelector('[data-status]');
      if (!input || !consent || !submit || !status) return;

      function sync() {
        submit.disabled = !consent.checked || (input.value.trim() !== '' && !input.validity.valid);
      }

      input.addEventListener('input', sync);
      consent.addEventListener('change', sync);
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!input.validity.valid) {
          status.textContent = 'Enter a valid email address';
          status.dataset.state = 'error';
          input.focus();
          return;
        }
        status.textContent = 'Sending';
        status.dataset.state = 'loading';
        submit.disabled = true;
        // No backend in this build, so the address is never sent
        // anywhere. The status line says what happened and stops there.
        window.setTimeout(function () {
          status.textContent = 'You are on the list';
          status.dataset.state = 'ok';
          form.reset();
          sync();
        }, 900);
      });
      sync();
    });
  }

  function initViewToggles() {
    document.querySelectorAll('[data-view-toggle]').forEach(function (toggle) {
      var target = document.querySelector(toggle.dataset.viewToggle);
      if (!target) return;
      toggle.querySelectorAll('button[data-view]').forEach(function (button) {
        button.addEventListener('click', function () {
          target.dataset.view = button.dataset.view;
          toggle.querySelectorAll('button[data-view]').forEach(function (item) {
            item.setAttribute('aria-pressed', String(item === button));
          });
        });
      });
    });
  }

  // The advice page and the storefront both hold more than they show at
  // once. The extra items travel in the button's own data attribute, and
  // they arrive a batch at a time, the way the live site pages.
  function buildAdviceCard(item) {
    var card = document.createElement('a');
    card.className = 'advice-card';
    card.href = item.href;
    var media = document.createElement('span');
    media.className = 'advice-card__media';
    var image = document.createElement('img');
    image.src = item.image;
    image.alt = item.title;
    media.appendChild(image);
    var name = document.createElement('h2');
    name.className = 'advice-card__name capsize';
    name.textContent = item.title;
    card.appendChild(media);
    card.appendChild(name);
    return card;
  }

  function buildProductCard(item) {
    var card = document.createElement('article');
    card.className = 'product-card';
    var link = document.createElement('a');
    link.className = 'product-card__link';
    link.href = item.href;
    link.setAttribute('aria-label', item.title);
    var media = document.createElement('div');
    media.className = 'product-card__media';
    var image = document.createElement('img');
    image.src = item.image;
    image.alt = item.title;
    media.appendChild(image);
    var caption = document.createElement('div');
    caption.className = 'product-card__caption';
    var name = document.createElement('h3');
    name.className = 'product-card__title capsize';
    name.textContent = item.title;
    var price = document.createElement('p');
    price.className = 'product-card__price capsize';
    price.textContent = item.soldout ? 'Sold Out' : item.price;
    caption.appendChild(name);
    caption.appendChild(price);
    link.appendChild(media);
    link.appendChild(caption);
    card.appendChild(link);
    if (!item.soldout) {
      var pence = Math.round(parseFloat(item.price.replace(/[^0-9.]/g, '')) * 100);
      var add = document.createElement('button');
      add.type = 'button';
      add.className = 'product-card__add';
      add.textContent = 'Add to Cart';
      var cleanId = item.href.indexOf('?id=') !== -1 ? item.href.split('?id=').pop() : item.href.split('/').pop();
      add.dataset.cartAdd = cleanId;
      add.dataset.cartName = item.title;
      add.dataset.cartPrice = String(pence);
      add.dataset.cartImage = item.image;
      add.dataset.cartHref = item.href;
      card.appendChild(add);
    }
    return card;
  }

  function initLoadMore() {
    document.querySelectorAll('[data-load-more]').forEach(function (button) {
      var grid = document.querySelector(button.dataset.loadMore);
      if (!grid) return;
      var items;
      try {
        items = JSON.parse(button.dataset.extra || '[]');
      } catch (error) {
        button.textContent = 'Could not load more';
        button.disabled = true;
        return;
      }
      var batch = parseInt(button.dataset.batch, 10) || items.length;

      button.addEventListener('click', function () {
        var next = items.splice(0, batch);
        if (!next.length) {
          button.remove();
          return;
        }
        var make = button.dataset.kind === 'product' ? buildProductCard : buildAdviceCard;
        next.forEach(function (item) {
          grid.appendChild(make(item));
        });
        if (!items.length) button.remove();
      });
    });
  }

  initMailForms();
  initViewToggles();
  initLoadMore();
})();
