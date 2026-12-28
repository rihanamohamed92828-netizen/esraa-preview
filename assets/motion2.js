/* stronger motion, without ever touching the scroll */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  /* the cover drifts a little as the page moves: transform only, passive, one frame at a time */
  var media = document.querySelector('.cover .hero-media, .cover .arch-wrap');
  var ticking = false;
  function paint(){
    ticking = false;
    if (!media) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > window.innerHeight * 1.2) return;
    media.style.transform = 'translate3d(0,' + (y * 0.09).toFixed(2) + 'px,0)';
  }
  if (media) {
    window.addEventListener('scroll', function(){
      if (!ticking) { ticking = true; window.requestAnimationFrame(paint); }
    }, { passive: true });
    paint();
  }

  /* stagger the cards inside a grid even when the markup has no --i */
  var groups = document.querySelectorAll('.cat-grid, .prc-list, .jr-list, .pr-groups, .slot-grid');
  Array.prototype.forEach.call(groups, function(g){
    Array.prototype.forEach.call(g.children, function(c, i){
      if (!c.style.getPropertyValue('--i')) c.style.setProperty('--i', Math.min(i, 8));
    });
  });
})();
