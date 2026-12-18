/*
  FILE:     script.js
  GOES IN:  the repo root (next to index.html)
  WHAT:     small bits of behavior used by every page:
            1) the glow inside cards follows your cursor
            2) the Meow Music dropdown in the top bar opens and closes
*/
// Glow inside each card follows the pointer.
document.querySelectorAll('.card').forEach(function (card) {
  card.addEventListener('pointermove', function (e) {
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

// Meow Music dropdown in the top bar (click or tap to open; hover also works on desktop).
(function () {
  var dd = document.querySelector('.dropdown');
  if (!dd) return;
  var btn = dd.querySelector('button');
  function setOpen(open) {
    dd.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!dd.classList.contains('open'));
  });
  document.addEventListener('click', function (e) {
    if (!dd.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setOpen(false); btn.focus(); }
  });
  dd.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !dd.contains(e.relatedTarget)) setOpen(false);
  });
})();