// The "In the Media" carousel. It uses the layout and motion of the home page's project carousel
// (.carousel in stylesheet.css, startCarousel in site.js), but its cards are photos, so a timer
// moves it along instead of the end of a video.
//
// The timer waits while the pointer or keyboard is on the carousel, while it is off screen, and
// while it is paused. It starts paused for people who ask their device for less motion.
function startMediaCarousel(carousel, pauseButton) {
  var WAIT = 6000;
  var TIMING = { duration: 900, easing: 'cubic-bezier(.45,.05,.2,1)' };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var items = Array.prototype.map.call(carousel.querySelectorAll('.card'), function (card) {
    return { card: card, frame: card.querySelector('.frame'), copy: card.querySelector('.copy') };
  });
  var count = items.length, main = 0, running = [], turn = 0, timer = 0;
  var on = !reduce.matches, visible = false, hovered = false;

  function place() {
    items.forEach(function (it, i) {
      var slot = (i - main + count) % count;
      it.card.dataset.slot = slot;
      it.card.classList.toggle('feature', slot === 0);
    });
  }

  function schedule() {
    clearTimeout(timer);
    var busy = hovered || carousel.querySelector(':focus-visible');
    if (on && visible && !busy && count > 1) timer = setTimeout(function () { move(1); }, WAIT);
  }

  function measure(it) {
    return { slot: +it.card.dataset.slot, box: it.frame.getBoundingClientRect(),
      shown: getComputedStyle(it.frame).visibility === 'visible', text: getComputedStyle(it.copy).visibility === 'visible' };
  }

  function move(step) {
    var id = ++turn, still = reduce.matches || !carousel.animate;
    var before = items.map(measure); // mid-flight positions count, so quick clicks stay smooth
    running.forEach(function (a) { a.cancel(); });
    running = [];
    var old = main;
    main = (main + step + count) % count;
    place();
    items.forEach(function (it, i) { it.card.style.zIndex = i === (step > 0 ? main : old) ? 3 : i === main || i === old ? 2 : ''; });

    function animate(el, frames, timing) { running.push(el.animate(frames, Object.assign({}, TIMING, timing))); }
    if (!still) items.map(measure).forEach(function (to, i) {
      var from = before[i], it = items[i], a = from.box, b = to.box;
      if (!from.shown && !to.shown) return;
      var dx = a.left - b.left, dy = a.top - b.top;
      var path = [{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + a.width / b.width + ')', visibility: 'visible' }, { transform: 'none', visibility: 'visible' }];
      if (from.slot === 0 && !to.shown) { path[0].opacity = 1; path[1].opacity = 0; }
      if (to.slot === 0 && !from.shown) { path[0].opacity = 0; path[1].opacity = 1; }
      animate(it.frame, path);
      if (!to.text) return;
      if (from.slot === 0 || to.slot === 0) animate(it.copy, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 400, fill: 'backwards' });
      else animate(it.copy, [{ transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: from.text ? 1 : 0 }, { transform: 'none', opacity: 1 }]);
    });

    carousel.classList.toggle('moving', !still);
    function settle() {
      if (id !== turn) return;
      running = [];
      carousel.classList.remove('moving');
    }
    if (still) settle();
    else Promise.all(running.map(function (a) { return a.finished; })).then(settle, function () {});
    schedule();
  }

  place();
  if (count < 2) return;
  carousel.querySelectorAll('.arrow').forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { move(+b.dataset.step); });
  });
  carousel.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { hovered = true; schedule(); } });
  carousel.addEventListener('pointerleave', function () { hovered = false; schedule(); });
  carousel.addEventListener('focusin', schedule);
  carousel.addEventListener('focusout', function () { setTimeout(schedule); });
  function label() { pauseButton.textContent = on ? 'Pause' : 'Play'; }
  pauseButton.hidden = false;
  pauseButton.addEventListener('click', function () { on = !on; label(); schedule(); });
  label();
  new IntersectionObserver(function (entries) {
    visible = entries[entries.length - 1].isIntersecting;
    schedule();
  }, { threshold: 0.35 }).observe(carousel.querySelector('.stage > div'));
}
