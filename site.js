// Cover videos: never more than one playing at a time.
// data-loop clips are separate: the publication clips all loop together while the list is on
// screen, and a second video on a project page loops while it is on screen.
// Home: a carousel of every project. The main video plays; when it ends, or an arrow is
// pressed, the line moves up one place and the old main project joins the end of it.
// Hovering (or tabbing to) a card in the line pauses the main video and previews that card.
// Projects list: videos play on hover only. Project page: its one video plays on screen.
(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll('video[data-cover]'));
  if (!clips.length || !('IntersectionObserver' in window)) return;
  var buttons = document.querySelectorAll('.motion');
  var loops = document.querySelectorAll('video[data-loop]');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var on = !reduce.matches;
  var carousel = document.querySelector('.carousel');
  var single = clips.length === 1 && !clips[0].closest('.card');
  var main = carousel || single ? clips[0] : null;
  var mainVisible = false;
  var preview = null;

  function sync() {
    clips.forEach(function (v) {
      if (on && (preview ? v === preview : v === main && mainVisible)) { var p = v.play(); if (p) p.catch(function () {}); }
      else v.pause();
    });
    buttons.forEach(function (b) { b.textContent = on ? 'Pause videos' : 'Play videos'; });
    syncLoops();
  }

  function syncLoops() {
    loops.forEach(function (v) {
      if (on && v.onScreen) { var p = v.play(); if (p) p.catch(function () {}); }
      else v.pause();
    });
  }

  function show(v) {
    if (v === main) v = null;
    if (v === preview) return;
    if (preview) preview.load(); // back to its poster
    preview = v;
    sync();
  }

  if (main) new IntersectionObserver(function (entries) {
    mainVisible = entries[entries.length - 1].isIntersecting;
    sync();
  }, { threshold: 0.35 }).observe(carousel ? carousel.querySelector('.stage > div') : main);

  if (!single) clips.forEach(function (v) {
    var card = v.closest('.card');
    card.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') show(v); });
    card.addEventListener('pointerleave', function () { if (preview === v) show(null); });
    card.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) show(v); });
    card.addEventListener('focusout', function () { if (preview === v) show(null); });
  });
  // A publication list starts and stops as one; a second video on a project page is on its own.
  [document.querySelector('.pubs')].concat(Array.prototype.slice.call(document.querySelectorAll('figure video[data-loop]'))).forEach(function (el) {
    if (el) new IntersectionObserver(function (entries) {
      loops.forEach(function (v) { if (el.contains(v)) v.onScreen = entries[entries.length - 1].isIntersecting; });
      syncLoops();
    }, { threshold: el.matches('video') ? 0.35 : 0 }).observe(el);
  });
  buttons.forEach(function (b) { b.hidden = false; b.addEventListener('click', function () { on = !on; sync(); }); });
  if (carousel) startCarousel();
  sync();

  function startCarousel() {
    var TIMING = { duration: 900, easing: 'cubic-bezier(.45,.05,.2,1)' };
    var running = [], turn = 0;
    var items = clips.map(function (v) {
      var card = v.closest('.card');
      return { video: v, card: card, frame: card.querySelector('.frame'), copy: card.querySelector('.copy') };
    });

    function measure(it) {
      return { slot: +it.card.dataset.slot, box: it.frame.getBoundingClientRect(),
        shown: getComputedStyle(it.frame).visibility === 'visible', text: getComputedStyle(it.copy).visibility === 'visible' };
    }
    function animate(el, frames, timing) { running.push(el.animate(frames, Object.assign({}, TIMING, timing))); }

    function move(step) {
      var id = ++turn, still = reduce.matches || !carousel.animate;
      var before = items.map(measure); // mid-flight positions count, so quick clicks stay smooth
      running.forEach(function (a) { a.cancel(); });
      running = [];
      if (preview) { preview.load(); preview = null; }

      var old = main;
      main = clips[(clips.indexOf(main) + step + clips.length) % clips.length];
      old.pause();
      old.loop = true;
      main.loop = false;
      if (main.readyState) main.load();
      items.forEach(function (it, i) {
        var slot = (i - clips.indexOf(main) + clips.length) % clips.length;
        it.card.dataset.slot = slot;
        it.card.classList.toggle('feature', slot === 0);
        it.card.style.zIndex = it.video === (step > 0 ? main : old) ? 3 : it.video === main || it.video === old ? 2 : '';
      });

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
        clips.forEach(function (v) { if (v !== main && v !== preview && v.currentTime > 0) v.load(); });
      }
      if (still) settle();
      else Promise.all(running.map(function (a) { return a.finished; })).then(settle, function () {});
      sync();
    }

    main.loop = false;
    clips.forEach(function (v) {
      v.addEventListener('ended', function () {
        if (v !== main) return;
        // Don't move the card out from under a keyboard user; replay it instead.
        if (v.closest('.card').querySelector('a:focus-visible')) sync();
        else move(1);
      });
    });
    carousel.querySelectorAll('.arrow').forEach(function (b) {
      b.hidden = false;
      b.addEventListener('click', function () { move(+b.dataset.step); });
    });
  }
})();
