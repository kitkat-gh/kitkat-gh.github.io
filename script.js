/*
  FILE:     script.js
  GOES IN:  the repo root (next to index.html)
  WHAT:     small bits of behavior used by every page:
            1) the glow inside cards follows your cursor
            2) the Mods and Meow Music dropdowns in the top bar open and close
*/
document.querySelectorAll('.card').forEach(function (card) {
  card.addEventListener('pointermove', function (e) {
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

(function () {
  var dropdowns = Array.prototype.slice.call(document.querySelectorAll('.dropdown'));
  if (!dropdowns.length) return;
  function setOpen(dd, open) {
    dd.classList.toggle('open', open);
    dd.querySelector('button').setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function closeAll(except) {
    dropdowns.forEach(function (dd) { if (dd !== except) setOpen(dd, false); });
  }
  dropdowns.forEach(function (dd) {
    var btn = dd.querySelector('button');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !dd.classList.contains('open');
      closeAll(dd);
      setOpen(dd, open);
    });
    dd.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !dd.contains(e.relatedTarget)) setOpen(dd, false);
    });
  });
  document.addEventListener('click', function (e) {
    dropdowns.forEach(function (dd) { if (!dd.contains(e.target)) setOpen(dd, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var openOne = dropdowns.filter(function (dd) { return dd.classList.contains('open'); })[0];
      closeAll(null);
      if (openOne) openOne.querySelector('button').focus();
    }
  });
})();