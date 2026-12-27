// Cover videos: never more than one playing at a time.
// Home: the feature card plays; when it ends, the next project swaps into its place.
// Hovering (or tabbing to) another card pauses the feature and previews that card in place.
// Projects list: videos play on hover only. Project page: its one video plays on screen.
(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll('video[data-cover]'));
  if (!clips.length || !('IntersectionObserver' in window)) return;
  var button = document.querySelector('.motion');
  var on = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var visible = new Set();
  var single = clips.length === 1 && !clips[0].closest('.card');
  var feature = document.querySelector('.card.feature');
  var main = single ? clips[0] : feature && feature.querySelector('video');
  var preview = null;

  function sync() {
    var active = preview || main;
    clips.forEach(function (v) {
      if (on && v === active && visible.has(v)) { var p = v.play(); if (p) p.catch(function () {}); }
      else v.pause();
    });
    if (button) button.textContent = on ? 'Pause videos' : 'Play videos';
  }

  function show(v) {
    if (v === main) v = null;
    if (v === preview) return;
    if (preview) preview.load(); // back to its poster
    preview = v;
    sync();
  }

  function rotate() {
    var next = clips[(clips.indexOf(main) + 1) % clips.length];
    var from = main.closest('.card'), to = next.closest('.card');
    // Don't move the card out from under a keyboard user; replay it instead.
    if (from.querySelector('a:focus-visible')) { sync(); return; }
    var slot = document.createComment('');
    to.replaceWith(slot);
    from.replaceWith(to);
    slot.replaceWith(from);
    from.classList.remove('feature');
    to.classList.add('feature');
    main.loop = true;
    next.loop = false;
    main.load();
    next.load();
    main = next;
    preview = null;
    [from, to].forEach(function (c) { if (c.animate) c.animate({ opacity: [0, 1] }, { duration: 450, easing: 'ease-out' }); });
    sync();
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
    sync();
  }, { threshold: 0.35 });

  clips.forEach(function (v) {
    io.observe(v);
    if (single) return;
    var card = v.closest('.card');
    card.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') show(v); });
    card.addEventListener('pointerleave', function () { if (preview === v) show(null); });
    card.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) show(v); });
    card.addEventListener('focusout', function () { if (preview === v) show(null); });
    if (feature) v.addEventListener('ended', function () { if (v === main) rotate(); });
  });
  if (feature) main.loop = false;
  if (button) { button.hidden = false; button.addEventListener('click', function () { on = !on; sync(); }); }
  sync();
})();
