/* pv-extra.js — the coupon the patient can keep as a file */
(function () {
  var btn = document.getElementById('vchHint');
  if (!btn) return;

  var W = 1080, H = 680;

  function rr(x, l, t, w, h, r) {
    x.beginPath();
    x.moveTo(l + r, t);
    x.arcTo(l + w, t, l + w, t + h, r);
    x.arcTo(l + w, t + h, l, t + h, r);
    x.arcTo(l, t + h, l, t, r);
    x.arcTo(l, t, l + w, t, r);
    x.closePath();
  }

  function card() {
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var x = c.getContext('2d');

    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#5c0d23');
    g.addColorStop(.55, '#430318');
    g.addColorStop(1, '#28010f');
    x.fillStyle = g; x.fillRect(0, 0, W, H);

    var rg = x.createRadialGradient(W * .62, H * .28, 30, W * .62, H * .28, W * .62);
    rg.addColorStop(0, 'rgba(165,22,62,.55)');
    rg.addColorStop(1, 'rgba(165,22,62,0)');
    x.fillStyle = rg; x.fillRect(0, 0, W, H);

    x.strokeStyle = '#d9a851'; x.lineWidth = 3;
    rr(x, 34, 34, W - 68, H - 68, 28); x.stroke();
    x.strokeStyle = 'rgba(217,168,81,.42)'; x.lineWidth = 1;
    rr(x, 50, 50, W - 100, H - 100, 20); x.stroke();

    x.textAlign = 'center';
    try { x.direction = 'rtl'; } catch (e) {}

    x.fillStyle = '#f7dc9f';
    x.font = '600 30px "El Messiri", Georgia, serif';
    x.fillText('كوبون استشارة', W / 2, 172);

    x.fillStyle = '#ffffff';
    x.font = '700 92px "El Messiri", Georgia, serif';
    x.fillText('استشارة مجانية', W / 2, 292);

    x.fillStyle = 'rgba(255,255,255,.94)';
    x.font = '500 36px "El Messiri", Georgia, serif';
    x.fillText('د. إسراء عبدالناصر صبره', W / 2, 366);

    x.fillStyle = 'rgba(247,220,159,.95)';
    x.font = '500 25px "Readex Pro", system-ui, sans-serif';
    x.fillText('أخصائية تقويم الأسنان', W / 2, 408);

    x.strokeStyle = 'rgba(217,168,81,.55)';
    x.lineWidth = 2; x.setLineDash([7, 11]);
    x.beginPath(); x.moveTo(118, 468); x.lineTo(W - 118, 468); x.stroke();
    x.setLineDash([]);

    x.fillStyle = '#ffffff';
    x.font = '600 32px "El Messiri", Georgia, serif';
    x.fillText('اعرض الصورة في العيادة', W / 2, 540);

    x.fillStyle = 'rgba(255,255,255,.6)';
    x.font = '400 21px "Readex Pro", system-ui, sans-serif';
    x.fillText('صورة واحدة لكل زيارة · صالحة لمرة واحدة', W / 2, 592);

    return c;
  }

  btn.addEventListener('click', function () {
    var go = function () {
      var c = card();
      var a = document.createElement('a');
      a.download = 'esraa-consultation-coupon.png';
      a.href = c.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      a.remove();
      var lbl = btn.querySelector('.vch-hint-t');
      if (!lbl) return;
      var old = lbl.textContent;
      lbl.textContent = 'اتحفظت ✓';
      setTimeout(function () { lbl.textContent = old; }, 2600);
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    else go();
  });
})();

/* keep the hero name tightened even after the AR/EN switch rewrites it */
(function () {
  var n = document.querySelector('.pv-name');
  if (!n) return;
  function wrap() {
    if (n.querySelector('.pv-ale')) return;
    var t = n.textContent;
    if (!t || t.charCodeAt(0) !== 0x625) return;
    var sp = document.createElement('span');
    sp.className = 'pv-ale';
    sp.textContent = t.charAt(0);
    n.textContent = t.slice(1);
    n.insertBefore(sp, n.firstChild);
  }
  wrap();
  new MutationObserver(wrap).observe(n, { childList: true, characterData: true, subtree: true });
})();

