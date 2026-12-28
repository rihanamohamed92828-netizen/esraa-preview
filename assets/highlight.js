/* The highlighter, ported from the old build.
   Behaviour is the old build's, step for step: one point on the page, carried by a
   slow Lissajous drift; the pointer or a finger takes it over and holds it for 2.6s
   after the last move, then it drifts again. Text marked .lt / .ltb is painted with
   a radial light centred on that point, so the words light up as it passes over them.
   #nxglow is the same point as a soft rose wash. Nothing here blocks scrolling or
   changes layout: it only writes --gx/--gy/--lx/--ly. */
(function () {
  'use strict';
  window.__hl=1;
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var px = null, py = null, touched = false, dirty = true, lastMove = 0, t0 = performance.now();

  function move(x, y) {
    px = x; py = y; touched = true; lastMove = performance.now(); dirty = true;
  }
  window.addEventListener('pointermove', function (e) { move(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('touchstart', function (e) {
    var t = e.touches[0]; if (t) move(t.clientX, t.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    var t = e.touches[0]; if (t) move(t.clientX, t.clientY);
  }, { passive: true });
  window.addEventListener('scroll', function () { dirty = true; }, { passive: true });
  window.addEventListener('resize', function () { dirty = true; });

  if (!document.getElementById('nxglow')) {
    var g = document.createElement('div');
    g.id = 'nxglow';
    g.setAttribute('aria-hidden', 'true');
    document.body.appendChild(g);
  }

  /* which text carries the light: page-level words only. Never a card, a chip, a
     form, a button, a summary or anything holding an icon, an image or a link. */
  var SKIP = '.hd,.ft,nav,button,a,label,summary,details,form,input,select,textarea,' +
    '.ex-card,.chip,.fold,.qa,.step,.clinic,.bstep,.book,.side,.facts,.cta,.hero-media,.arch,.fine';
  var SEL = '.hero-name .l1,.claim,.lede,.hero-title,.sec-hd>h2,.doc-bio,.sec-in>p';

  function ok(el) {
    if (el.closest(SKIP)) return false;
    if (el.querySelector('a,button,img,svg,picture,video,div,ul,ol,table,input,select,textarea')) return false;
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
      if (c.tagName !== 'BR' && c.tagName !== 'SPAN') return false;
    }
    return (el.textContent || '').replace(/\s+/g, '').length >= 3;
  }

  function mark() {
    var els = document.querySelectorAll(SEL), i, el;
    for (i = 0; i < els.length; i++) {
      el = els[i];
      if (!ok(el)) { el.classList.remove('lt', 'ltb'); continue; }
      if (el.classList.contains('ltb')) { el.classList.add('ltb'); continue; }
      el.classList.add('lt');
    }
    dirty = true;
  }

  function frame(now) {
    if (!touched || now - lastMove > 2600) {
      if (reduce) {
        if (px === null) { px = window.innerWidth * 0.5; py = window.innerHeight * 0.4; }
        dirty = true;
      } else {
        var w = window.innerWidth, h = window.innerHeight, r = (now - t0) / 1000;
        px = w * (0.5 + 0.34 * Math.sin(r * 0.55));
        py = h * (0.45 + 0.3 * Math.sin(r * 0.37 + 1.3));
        dirty = true;
      }
    }
    if (dirty) {
      dirty = false;
      var root = document.documentElement;
      root.style.setProperty('--gx', px + 'px');
      root.style.setProperty('--gy', py + 'px');
      var els = document.querySelectorAll('.lt,.ltb'), i, el, rect;
      for (i = 0; i < els.length; i++) {
        el = els[i];
        rect = el.getBoundingClientRect();
        if (rect.bottom < -400 || rect.top > window.innerHeight + 400) continue;
        el.style.setProperty('--lx', (px - rect.left) + 'px');
        el.style.setProperty('--ly', (py - rect.top) + 'px');
      }
    }
    requestAnimationFrame(frame);
  }

  mark();
  window.addEventListener('load', mark);
  window.addEventListener('resize', mark);
  try {
    new MutationObserver(function () { mark(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  } catch (e) {}
  requestAnimationFrame(frame);
})();
