// The "In the Media" carousel: a row of equal cards that moves one place at a time and loops.
// The next card waits faded at the right edge, like the project carousel on the home page.
// The styles are in index.html; this file only sets each card's place (--slot) in the row.
//
// The timer waits while the pointer or keyboard is on the row, while it is off screen, and while
// it is paused. It starts paused for people who ask their device for less motion.
function startMediaCarousel(row, controls) {
  var WAIT = 5000;
  var cards = Array.prototype.slice.call(row.children), count = cards.length;
  var first = 0, timer = 0, visible = false, hovered = false;
  var on = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pauseButton = controls.querySelector('.motion');

  // Slot 0 is the left card. The card before it waits hidden in slot -1, so it can slide back in.
  function place() {
    cards.forEach(function (card, i) {
      var slot = (i - first + count) % count;
      if (slot === count - 1 && count > 5) slot = -1;
      var jumps = card.dataset.slot !== undefined && Math.abs(slot - card.dataset.slot) > 1;
      card.style.transition = jumps ? 'none' : ''; // crosses from one hidden end to the other
      card.dataset.slot = slot;
      card.style.setProperty('--slot', slot);
    });
  }
  function move(step) {
    first = (first + step + count) % count;
    place();
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    var busy = hovered || row.querySelector(':focus-visible');
    if (on && visible && !busy) timer = setTimeout(function () { move(1); }, WAIT);
  }
  function label() { pauseButton.textContent = on ? 'Pause' : 'Play'; }

  place();
  if (count < 2) return;
  controls.hidden = false;
  controls.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () { move(+b.dataset.step); });
  });
  pauseButton.addEventListener('click', function () { on = !on; label(); schedule(); });
  row.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { hovered = true; schedule(); } });
  row.addEventListener('pointerleave', function () { hovered = false; schedule(); });
  row.addEventListener('focusin', schedule);
  row.addEventListener('focusout', function () { setTimeout(schedule); });
  label();
  new IntersectionObserver(function (entries) {
    visible = entries[entries.length - 1].isIntersecting;
    schedule();
  }, { threshold: 0.35 }).observe(row);
}
