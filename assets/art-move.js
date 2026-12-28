/* the problem drawings: they start moving when they come into view, and the
   visitor can push them around with a finger or the mouse */
(function () {
  var SEL = '.prc-img.art, .hero-fig.art';
  function boot(box) {
    if (box.dataset.artReady) return;
    box.dataset.artReady = '1';
    box.style.touchAction = 'none';
    box.style.cursor = 'grab';
    var ox = 0, oy = 0, sx = 0, sy = 0, dragging = false, moved = false;
    var LIM = box.classList.contains('hero-fig') ? 46 : 14;
    function apply() {
      box.style.transform = 'translate(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px)';
    }
    box.addEventListener('pointerdown', function (e) {
      dragging = true; moved = false;
      sx = e.clientX - ox; sy = e.clientY - oy;
      box.setPointerCapture(e.pointerId);
      box.classList.add('art-grab');
      box.style.transition = 'none';
    });
    box.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var nx = e.clientX - sx, ny = e.clientY - sy;
      if (Math.abs(nx) > 2 || Math.abs(ny) > 2) moved = true;
      ox = Math.max(-LIM, Math.min(LIM, nx));
      oy = Math.max(-LIM, Math.min(LIM, ny));
      apply();
    });
    function end(e) {
      if (!dragging) return;
      dragging = false;
      box.classList.remove('art-grab');
      box.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1)';
      try { box.releasePointerCapture(e.pointerId); } catch (err) {}
      setTimeout(function () {
        box.style.transition = 'transform 1.1s cubic-bezier(.22,1,.36,1)';
        ox = 0; oy = 0; apply();
      }, 1400);
    }
    box.addEventListener('pointerup', end);
    box.addEventListener('pointercancel', end);
    box.addEventListener('click', function (e) { if (moved) { e.preventDefault(); } }, true);
  }
  function scan() { Array.prototype.forEach.call(document.querySelectorAll(SEL), boot); }
  if (document.readyState !== 'loading') scan(); else document.addEventListener('DOMContentLoaded', scan);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) {
        if (r.isIntersecting) { r.target.classList.add('art-live'); io.unobserve(r.target); }
      });
    }, { threshold: 0.35 });
    var watch = function () { Array.prototype.forEach.call(document.querySelectorAll(SEL), function (b) { io.observe(b); }); };
    if (document.readyState !== 'loading') watch(); else document.addEventListener('DOMContentLoaded', watch);
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      Array.prototype.forEach.call(document.querySelectorAll(SEL), function (b) { b.classList.add('art-live'); });
    });
  }
})();
