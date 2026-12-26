// Plays each card's cover video only while it is on screen.
(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll('video[data-cover]'));
  if (!clips.length || !('IntersectionObserver' in window)) return;
  var button = document.querySelector('.motion');
  var on = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var visible = new Set();

  function sync() {
    clips.forEach(function (v) {
      if (on && visible.has(v)) { var p = v.play(); if (p) p.catch(function () {}); }
      else v.pause();
    });
    if (button) button.textContent = on ? 'Pause videos' : 'Play videos';
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); });
    sync();
  }, { threshold: 0.35 });
  clips.forEach(function (v) { io.observe(v); });
  if (button) { button.hidden = false; button.addEventListener('click', function () { on = !on; sync(); }); }
  sync();
})();
