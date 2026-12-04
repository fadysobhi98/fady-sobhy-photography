(function () {
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.sec img, .hero img'));
  if (!imgs.length) return;
  var v = document.createElement('div');
  v.id = 'viewer';
  v.innerHTML = '<button class="vbtn vclose" aria-label="Close">&times;</button>' +
    '<button class="vbtn vprev" aria-label="Previous">&#8249;</button>' +
    '<img alt="">' +
    '<button class="vbtn vnext" aria-label="Next">&#8250;</button>';
  document.body.appendChild(v);
  var big = v.querySelector('img');
  var i = 0;

  function preload(n) {
    if (n < 0 || n >= imgs.length) return;
    var im = new Image();
    im.src = imgs[n].getAttribute('data-full') || imgs[n].src;
  }
  function show(n) {
    i = (n + imgs.length) % imgs.length;
    var src = imgs[i].getAttribute('data-full') || imgs[i].src;
    big.src = src;
    big.alt = imgs[i].alt || '';
    preload(i + 1); preload(i - 1);
  }
  function open(n) {
    show(n);
    v.classList.add('on');
    document.body.classList.add('locked');
  }
  function close() {
    v.classList.remove('on');
    document.body.classList.remove('locked');
    big.removeAttribute('src');
  }
  imgs.forEach(function (im, n) {
    im.style.cursor = 'zoom-in';
    im.addEventListener('click', function () { open(n); });
  });
  v.querySelector('.vclose').addEventListener('click', close);
  v.querySelector('.vprev').addEventListener('click', function (e) { e.stopPropagation(); show(i - 1); });
  v.querySelector('.vnext').addEventListener('click', function (e) { e.stopPropagation(); show(i + 1); });
  v.addEventListener('click', function (e) { if (e.target === v) close(); });
  document.addEventListener('keydown', function (e) {
    if (!v.classList.contains('on')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
  });
  var sx = 0, sy = 0;
  v.addEventListener('touchstart', function (e) {
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
  }, { passive: true });
  v.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx;
    var dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(dx < 0 ? i + 1 : i - 1);
    else if (dy > 90) close();
  }, { passive: true });
})();
