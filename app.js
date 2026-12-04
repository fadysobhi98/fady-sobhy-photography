(function () {
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  var viewer = document.getElementById('viewer');
  var img = document.getElementById('viewer-img');
  var count = document.getElementById('viewer-count');
  var index = 0;

  function preload(i) {
    if (i < 0 || i >= shots.length) return;
    var p = new Image();
    p.src = shots[i].getAttribute('data-full');
  }
  function show(i) {
    index = (i + shots.length) % shots.length;
    var el = shots[index];
    img.src = el.getAttribute('data-full');
    img.alt = el.querySelector('img').alt;
    count.textContent = (index + 1) + ' of ' + shots.length;
    preload(index + 1); preload(index - 1);
  }
  function open(i) {
    show(i);
    viewer.hidden = false;
    document.body.classList.add('locked');
    requestAnimationFrame(function () { viewer.classList.add('open'); });
    viewer.querySelector('.close').focus();
  }
  function close() {
    viewer.classList.remove('open');
    document.body.classList.remove('locked');
    setTimeout(function () { viewer.hidden = true; img.removeAttribute('src'); }, 160);
    shots[index].focus();
  }

  shots.forEach(function (el, i) {
    el.addEventListener('click', function () { open(i); });
  });
  viewer.querySelector('.close').addEventListener('click', close);
  viewer.querySelector('.prev').addEventListener('click', function (e) { e.stopPropagation(); show(index - 1); });
  viewer.querySelector('.next').addEventListener('click', function (e) { e.stopPropagation(); show(index + 1); });
  viewer.addEventListener('click', function (e) { if (e.target === viewer || e.target === img) close(); });
  document.addEventListener('keydown', function (e) {
    if (viewer.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(index + 1);
    else if (e.key === 'ArrowLeft') show(index - 1);
  });
  var x0 = null, y0 = null;
  viewer.addEventListener('touchstart', function (e) {
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  viewer.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    var dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { show(index + (dx < 0 ? 1 : -1)); }
    x0 = null; y0 = null;
  }, { passive: true });
})();
