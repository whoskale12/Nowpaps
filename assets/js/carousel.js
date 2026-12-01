/* ==========================================================================
   NOWPAPS — the hero
   Five slides, and three things that follow the active one: the rolling
   lookbook index, the mobile title and the button. The accent travels with
   the slide, because the live site sets the fill, the text colour and the
   scrim colour on the slide itself and lets everything else read them
   from there.

   Motion tokens are the ones measured from the live site: slide crossfade
   250ms cubic-bezier(.4,0,.2,1), index roll on the same curve, link
   hover 150ms.
   ========================================================================== */
(function () {
  'use strict';

  // The index spacing on the live site is not a fixed row pitch. The gaps
  // grow towards the centre, 11.53 then 16.10 then 21.42 then 27.50px,
  // and that curve is the signature of the index, so the nine offsets are
  // written out rather than derived from a step.
  var OFFSETS = [-84.5564, -73.0222, -56.9251, -35.5045, -8, 19.5045, 40.9251, 57.0222, 68.5564];
  var OPACITIES = [0, 0.037037, 0.171468, 0.470508, 1, 0.470508, 0.171468, 0.037037, 0];

  var DWELL = 6000;

  function init() {
    var hero = document.querySelector('[data-hero]');
    if (!hero) return;

    var slides = Array.prototype.slice.call(hero.querySelectorAll('.hero__slide'));
    if (!slides.length) return;

    var group = hero.querySelector('[data-ticker-group]');
    var list = hero.querySelector('[data-ticker]');
    var cta = hero.querySelector('[data-cta]');
    var ctaLabel = hero.querySelector('[data-cta-label]');
    var ctaMobile = hero.querySelector('[data-cta-mobile]');
    var ctaLabelMobile = hero.querySelector('[data-cta-label-mobile]');
    var title = hero.querySelector('[data-title]');
    var titleSpans = title ? {
      prev: title.querySelector('[data-title-prev]'),
      current: title.querySelector('[data-title-current]'),
      next: title.querySelector('[data-title-next]')
    } : null;
    var prev = hero.querySelector('[data-carousel="prev"]');
    var next = hero.querySelector('[data-carousel="next"]');

    var index = 0;
    var timer = null;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function titleOf(i) {
      return slides[i].dataset.title || '';
    }

    function linkOf(i) {
      return slides[i].dataset.link || '';
    }

    function paintTitle(span, text, position) {
      if (!span) return;
      span.textContent = text;
      span.style.opacity = position === 'none' ? '1' : '0';
      span.style.transform = position === 'none' ? 'none' : 'translateX(' + position + ')';
    }

    // The three title spans keep their place in the grid and swap roles:
    // the one that was next becomes the current title and slides in from
    // the right, the one that was current slides out to the left, and the
    // one that was previous crosses to the far side while it is hidden.
    function shiftTitle(from, to) {
      if (!titleSpans) return;
      var outgoing = titleSpans.current;
      var incoming = titleSpans.next;
      var spare = titleSpans.prev;
      paintTitle(outgoing, titleOf(from), '-100%');
      paintTitle(incoming, titleOf(to), 'none');
      paintTitle(spare, titleOf((to + 1) % slides.length), '100%');
      titleSpans.prev = incoming;
      titleSpans.current = outgoing;
      titleSpans.next = spare;
    }

    function paintIndex(active) {
      if (!list) return;
      var items = list.children;
      for (var i = 0; i < items.length; i++) {
        var slide = (active + i - 4 + slides.length * 2) % slides.length;
        var link = items[i].querySelector('a');
        var opacity = OPACITIES[i];
        items[i].style.opacity = String(opacity);
        items[i].style.transform = 'translateY(' + OFFSETS[i] + 'px)';
        items[i].style.pointerEvents = opacity === 0 ? 'none' : 'auto';
        if (opacity === 0) {
          items[i].setAttribute('aria-hidden', 'true');
        } else {
          items[i].removeAttribute('aria-hidden');
        }
        link.textContent = titleOf(slide);
        link.href = linkOf(slide);
        link.tabIndex = opacity === 0 ? -1 : 0;
        if (i === 4) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    }

    function paintAccent(active) {
      var slide = slides[active];
      hero.style.setProperty('--color-button-bg', slide.style.getPropertyValue('--color-button-bg'));
      hero.style.setProperty('--color-button-text', slide.style.getPropertyValue('--color-button-text'));
      hero.style.setProperty('--overlay-color', slide.style.getPropertyValue('--overlay-color'));
      // The wash strength and the bottom wash are optional: a slide that
      // carries a bright photograph sets them, the others leave them at
      // the default.
      hero.style.setProperty('--overlay-strength', slide.style.getPropertyValue('--overlay-strength') || '1');
      hero.style.setProperty('--overlay-bottom', slide.style.getPropertyValue('--overlay-bottom') || '0');
    }

    function paintButton(active) {
      var label = slides[active].dataset.cta || '';
      var link = linkOf(active);
      if (ctaLabel) ctaLabel.textContent = label;
      if (cta) cta.href = link;
      if (ctaLabelMobile) ctaLabelMobile.textContent = label;
      if (ctaMobile) ctaMobile.href = link;
    }

    function show(nextIndex) {
      var previous = index;
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.dataset.active = String(i === index);
      });
      paintAccent(index);
      paintIndex(index);
      paintButton(index);
      if (titleSpans) shiftTitle(previous, index);
      if (title) title.setAttribute('aria-label', titleOf(index));
    }

    function stop() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (!reducedMotion.matches && !document.hidden) {
        timer = window.setInterval(function () { show(index + 1); }, DWELL);
      }
    }

    function move(step) {
      show(index + step);
      start();
    }

    // The nine index entries are built once and then only re-pointed, so
    // the DOM order stays the same and only the text and the offsets move.
    if (list) {
      for (var i = 0; i < OFFSETS.length; i++) {
        var item = document.createElement('li');
        item.className = 'ticker__item';
        var heading = document.createElement('h2');
        var link = document.createElement('a');
        link.className = 'capsize';
        link.href = '#';
        heading.appendChild(link);
        item.appendChild(heading);
        list.appendChild(item);
      }
    }

    paintIndex(0);
    paintAccent(0);
    paintButton(0);
    if (titleSpans) {
      paintTitle(titleSpans.prev, titleOf((slides.length - 1) % slides.length), '-100%');
      paintTitle(titleSpans.current, titleOf(0), 'none');
      paintTitle(titleSpans.next, titleOf(1 % slides.length), '100%');
      title.setAttribute('aria-label', titleOf(0));
    }

    start();
    prev && prev.addEventListener('click', function () { move(-1); });
    next && next.addEventListener('click', function () { move(1); });
    document.addEventListener('visibilitychange', start);
    reducedMotion.addEventListener && reducedMotion.addEventListener('change', start);
    document.addEventListener('keydown', function (event) {
      if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    });
  }

  init();
})();
