(function () {
  'use strict';

  var CART_KEY = 'nowpaps-cart';
  var currentProduct = null;

  function getCatalog() {
    return fetch('data/catalog.json', { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('Catalog request failed');
        return response.json();
      })
      .then(function (data) {
        return (data.products || []).map(function (p, index) {
          var slug = p.slug || p.id || ('archive-item-' + String(index + 1).padStart(2, '0'));
          var rawTitle = (p.title !== undefined ? p.title : p.name) || '';
          var description = p.description || '';
          var fallbackSource = rawTitle || description.split('\n')[0] || '';
          var fallbackTitle = fallbackSource.trim().split(/\s+/).slice(0, 5).join(' ');
          var title = fallbackTitle || 'Archive Item #' + String(index + 1).padStart(2, '0');
          var images = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
          var numericPrice = typeof p.price === 'number' ? Math.round(p.price * 100) : null;
          return {
            slug: slug,
            id: p.id || slug,
            name: title,
            title: title,
            description: description,
            priceLabel: numericPrice === null ? '' : '£' + (numericPrice / 100).toFixed(2).replace('.00', ''),
            price: numericPrice,
            image: images[0] || '',
            images: images,
            available: p.availability !== 'sold_out',
            cartHref: 'product.html?slug=' + encodeURIComponent(slug),
            specs: p.specs || [],
            sizes: p.sizes || []
          };
        });
      });
  }

  function paintCartBadges() {
    var lines;
    try { lines = JSON.parse(window.localStorage.getItem(CART_KEY) || '[]'); } catch (error) { lines = []; }
    var total = lines.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (badge) {
      badge.textContent = String(total);
      badge.hidden = total === 0;
    });
  }

  function addToCart(product) {
    var lines;
    try { lines = JSON.parse(window.localStorage.getItem(CART_KEY) || '[]'); } catch (error) { return false; }

    var line = lines.find(function (item) { return item.id === product.id; });
    if (line) line.quantity += 1;
    else lines.push({
      id: product.id,
      name: product.name || product.slug,
      price: product.price || 0,
      image: product.image,
      href: product.cartHref,
      quantity: 1
    });

    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
      paintCartBadges();
      return true;
    } catch (error) {
      return false;
    }
  }

  function parseDescription(description) {
    var lines = (description || '').split('\n').map(function (line) { return line.trim(); }).filter(Boolean);
    var sizeTokens = [];
    lines.forEach(function (line) {
      if (/^size\b/i.test(line)) {
        line.replace(/^size\b/i, '').split(/[.,;]/).forEach(function (part) {
          part.trim().split(/\s+/).forEach(function (token) {
            if (/^[a-z0-9]+$/i.test(token) && token.length <= 4) sizeTokens.push(token.toUpperCase());
          });
        });
      }
    });
    var seen = {};
    var sizes = sizeTokens.filter(function (s) { if (!seen[s]) { seen[s] = true; return true; } return false; });
    return { bullets: lines, sizes: sizes };
  }

  function renderProductFromData(product, prevProduct, nextProduct) {
    currentProduct = product;
    document.title = (product.title || 'Product') + ' | NOWPAPS';

    var image = document.querySelector('[data-product-image]');
    var thumbsWrap = document.querySelector('[data-product-thumbs]');
    var images = product.images && product.images.length ? product.images : (product.image ? [product.image] : []);

    if (image && images.length > 0) {
      image.src = images[0];
      image.alt = product.title || 'NOWPAPS product';
    }

    if (thumbsWrap) {
      thumbsWrap.innerHTML = '';
      if (images.length > 1) {
        thumbsWrap.hidden = false;
        images.forEach(function (imgSrc, idx) {
          var btn = document.createElement('button');
          btn.className = 'product-detail__thumb' + (idx === 0 ? ' product-detail__thumb--active' : '');
          btn.type = 'button';
          btn.setAttribute('aria-label', 'View image ' + (idx + 1));
          var thumbImg = document.createElement('img');
          thumbImg.src = imgSrc;
          thumbImg.alt = (product.title || 'Product') + ' ' + (idx + 1);
          btn.appendChild(thumbImg);
          btn.addEventListener('click', function () {
            if (image) image.src = imgSrc;
            thumbsWrap.querySelectorAll('.product-detail__thumb').forEach(function (el) {
              el.classList.remove('product-detail__thumb--active');
            });
            btn.classList.add('product-detail__thumb--active');
          });
          thumbsWrap.appendChild(btn);
        });
      } else {
        thumbsWrap.hidden = true;
      }
    }

    var titleEl = document.querySelector('[data-product-name]');
    if (titleEl) {
      titleEl.textContent = product.title || '';
      titleEl.hidden = !product.title;
    }

    var statusTextEl = document.querySelector('[data-product-status-text]');
    if (statusTextEl) {
      statusTextEl.textContent = product.available ? 'Available' : 'Sold Out';
      statusTextEl.hidden = false;
    }

    var parsed = parseDescription(product.description);

    var bulletsEl = document.querySelector('[data-product-bullets]');
    if (bulletsEl) {
      bulletsEl.innerHTML = '';
      if (parsed.bullets.length > 0) {
        parsed.bullets.forEach(function (line) {
          var li = document.createElement('li');
          li.textContent = line;
          bulletsEl.appendChild(li);
        });
        bulletsEl.hidden = false;
      } else {
        bulletsEl.hidden = true;
      }
    }

    var modelEl = document.querySelector('[data-product-model]');
    if (modelEl) {
      modelEl.textContent = 'MODEL IS 188CM WEARING SIZE LARGE';
      modelEl.hidden = false;
    }

    var priceEl = document.querySelector('[data-product-price]');
    if (priceEl) {
      if (product.priceLabel) {
        priceEl.textContent = product.priceLabel;
        priceEl.hidden = false;
      } else {
        priceEl.hidden = true;
      }
    }

    var add = document.querySelector('[data-product-add]');
    var status = document.querySelector('[data-product-status]');

    if (product.available) {
      if (add) {
        add.hidden = false;
        add.addEventListener('click', function () {
          if (!addToCart(product)) {
            status.textContent = 'Cart could not be updated. Try again.';
            return;
          }
          status.textContent = 'Added to cart.';
          add.textContent = 'Added';
          window.setTimeout(function () { add.textContent = 'Add to Cart'; }, 1200);
        });
      }
    } else {
      if (add) add.hidden = true;
    }

    var sizeListEl = document.querySelector('[data-product-size-list]');
    if (sizeListEl) {
      sizeListEl.innerHTML = '';
      var sizes = parsed.sizes.length ? parsed.sizes : ['S', 'M', 'L', 'XL'];
      sizes.forEach(function (size) {
        var btn = document.createElement('button');
        btn.className = 'product-detail__size capsize';
        btn.type = 'button';
        btn.dataset.size = size;
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = size;
        btn.addEventListener('click', function () {
          sizeListEl.querySelectorAll('.product-detail__size').forEach(function (item) {
            item.setAttribute('aria-pressed', item === btn ? 'true' : 'false');
          });
          if (status) status.textContent = 'Size selected: ' + size;
        });
        sizeListEl.appendChild(btn);
      });
    }

    var pager = document.querySelector('[data-product-pager]');
    var prevEl = document.querySelector('[data-product-prev]');
    var nextEl = document.querySelector('[data-product-next]');
    if (pager && (prevProduct || nextProduct)) {
      pager.hidden = false;
      if (prevEl) {
        if (prevProduct) {
          prevEl.href = 'product.html?slug=' + encodeURIComponent(prevProduct.slug);
          prevEl.hidden = false;
        } else {
          prevEl.hidden = true;
        }
      }
      if (nextEl) {
        if (nextProduct) {
          nextEl.href = 'product.html?slug=' + encodeURIComponent(nextProduct.slug);
          nextEl.hidden = false;
        } else {
          nextEl.hidden = true;
        }
      }
    }

    document.querySelector('[data-product-loading]').hidden = true;
    document.querySelector('[data-product-content]').hidden = false;
  }

  function renderProductPage() {
    var page = document.querySelector('[data-product-page]');
    if (!page) return;

    var loading = document.querySelector('[data-product-loading]');
    var error = document.querySelector('[data-product-error]');
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug') || params.get('id');

    if (!slug) {
      loading.hidden = true;
      error.hidden = false;
      return;
    }

    getCatalog().then(function (catalog) {
      var idx = catalog.findIndex(function (item) {
        return item.slug === slug || item.id === slug;
      });
      if (idx === -1) throw new Error('Product not found');
      var product = catalog[idx];
      var prevProduct = idx > 0 ? catalog[idx - 1] : null;
      var nextProduct = idx < catalog.length - 1 ? catalog[idx + 1] : null;
      renderProductFromData(product, prevProduct, nextProduct);
    }).catch(function () {
      loading.hidden = true;
      error.hidden = false;
    });
  }

  function renderShopGrid() {
    var grid = document.querySelector('[data-shop-grid]');
    if (!grid) return;
    var loadMore = document.querySelector('[data-load-more=".shop-grid"]');
    if (loadMore) loadMore.remove();

    getCatalog().then(function (catalog) {
      grid.innerHTML = '';
      catalog.forEach(function (product) {
        var article = document.createElement('article');
        article.className = 'product-card';

        var link = document.createElement('a');
        link.className = 'product-card__link';
        link.href = 'product.html?slug=' + encodeURIComponent(product.slug);
        link.setAttribute('aria-label', product.title || 'NOWPAPS item');

        var media = document.createElement('div');
        media.className = 'product-card__media';
        var img = document.createElement('img');
        img.src = product.image;
        img.alt = product.title || 'NOWPAPS item';
        img.loading = 'lazy';
        media.appendChild(img);

        var caption = document.createElement('div');
        caption.className = 'product-card__caption';
        if (product.title) {
          var title = document.createElement('h3');
          title.className = 'product-card__title capsize';
          title.textContent = product.title;
          caption.appendChild(title);
        }
        if (product.priceLabel) {
          var price = document.createElement('p');
          price.className = 'product-card__price capsize';
          price.textContent = product.priceLabel;
          caption.appendChild(price);
        }

        link.appendChild(media);
        link.appendChild(caption);
        article.appendChild(link);
        grid.appendChild(article);
      });
    }).catch(function () {
      grid.innerHTML = '<p class="product-detail__state">Catalog unavailable.</p>';
    });
  }

  function initModals() {
    var lastFocused = null;

    function openModal(modal) {
      if (modal.id === 'technical-details-modal' && currentProduct) {
        var title = document.querySelector('[data-technical-details-title]');
        var list = document.querySelector('[data-technical-details-list]');
        if (title) title.textContent = currentProduct.title || 'Technical Details';
        if (list) {
          list.innerHTML = '';
          var parsed = parseDescription(currentProduct.description || '');
          parsed.bullets.forEach(function (line) {
            var li = document.createElement('li');
            li.textContent = line;
            list.appendChild(li);
          });
        }
      }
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
  }

  paintCartBadges();
  renderProductPage();
  renderShopGrid();
  initModals();
})();  // Ensure shop grid is populated from catalog (clear any old content)
  function renderShopGrid() {
    var grid = document.querySelector('[data-shop-grid]');
    if (!grid) return;
    grid.innerHTML = '';
    getCatalog().then(function (catalog) {
      catalog.forEach(function (product) {
        var article = document.createElement('article');
        article.className = 'product-card';
        var link = document.createElement('a');
        link.className = 'product-card__link';
        link.href = 'product.html?slug=' + encodeURIComponent(product.slug);
        link.setAttribute('aria-label', product.title || 'NOWPAPS item');
        var media = document.createElement('div');
        media.className = 'product-card__media';
        var img = document.createElement('img');
        img.src = product.image;
        img.alt = product.title || 'NOWPAPS item';
        img.loading = 'lazy';
        media.appendChild(img);
        var caption = document.createElement('div');
        caption.className = 'product-card__caption';
        if (product.title) {
          var title = document.createElement('h3');
          title.className = 'product-card__title capsize';
          title.textContent = product.title;
          caption.appendChild(title);
        }
        if (product.priceLabel) {
          var price = document.createElement('p');
          price.className = 'product-card__price capsize';
          price.textContent = product.priceLabel;
          caption.appendChild(price);
        }
        link.appendChild(media);
        link.appendChild(caption);
        article.appendChild(link);
        grid.appendChild(article);
      });
    }).catch(function () {
      grid.innerHTML = '<p class="product-detail__state">Catalog unavailable.</p>';
    });
  }
