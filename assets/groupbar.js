/* her word (8:27 PM): a bar that stays with her under the header on the
   services and problems lists and inside "أنواع تقويم الأسنان". */
(function () {
  function targets() {
    var out = [];
    [].forEach.call(document.querySelectorAll('details.group[id]'), function (g) {
      var nm = g.querySelector('.group-nm');
      out.push({ el: g, label: nm ? nm.textContent.trim() : g.id, open: function () { g.open = true; } });
    });
    if (!out.length) {
      [].forEach.call(document.querySelectorAll('.srv-list .srv'), function (s, i) {
        if (!s.id) s.id = 'type-' + (i + 1);
        var nm = s.querySelector('.srv-name');
        out.push({ el: s, label: nm ? nm.textContent.trim() : 'نوع ' + (i + 1), open: function () {} });
      });
    }
    return out;
  }
  function build() {
    var items = targets();
    if (items.length < 2) return;
    var hd = document.getElementById('hd');
    var main = document.querySelector('main') || document.body;
    var bar = document.createElement('nav');
    bar.className = 'grpbar';
    bar.setAttribute('aria-label', 'أقسام الصفحة');
    var box = document.createElement('div');
    box.className = 'grpbar-in';
    items.forEach(function (it) {
      var a = document.createElement('a');
      a.href = '#' + it.el.id;
      a.textContent = it.label;
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        it.open();
        var y = it.el.getBoundingClientRect().top + window.scrollY - (bar.offsetHeight + hdBottom() + 8);
        window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
        [].forEach.call(box.querySelectorAll('a'), function (o) { o.removeAttribute('aria-current'); });
        a.setAttribute('aria-current', 'true');
      });
      box.appendChild(a);
    });
    bar.appendChild(box);
    main.insertBefore(bar, main.firstChild);
    var st = document.createElement('style');
    st.id = 'grpbar-css';
    st.textContent = [
      '.grpbar{position:sticky;z-index:40;width:100%;margin:0;box-sizing:border-box;',
      'background:var(--grpbar-bg,#12070a);background-image:none;',
      'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);',
      'border-bottom:1px solid rgba(246,237,234,.12);',
      'box-shadow:0 14px 24px -20px rgba(0,0,0,.95)}',
      '.grpbar-in{display:flex;align-items:center;flex-wrap:wrap;gap:.15rem .1rem;',
      'padding:.3rem 10px;max-width:1440px;margin:0 auto;box-sizing:border-box;overflow:visible}',
      '.grpbar-in a{flex:0 0 auto;color:rgba(246,237,234,.80);text-decoration:none;font-weight:600;',
      'font-size:11.5px;line-height:1.5;padding:.3rem .45rem;white-space:nowrap;border:0;',
      'border-bottom:1.5px solid transparent;border-radius:0}',
      '.grpbar-in a:hover,.grpbar-in a:focus-visible{color:#f6edea}',
      '.grpbar-in a[aria-current]{color:#f7dc9f;border-bottom-color:rgba(233,178,73,.75)}',
      'details.group,.srv-list .srv{scroll-margin-top:140px}',
      '@media (max-width:520px){.grpbar-in{padding:.25rem 6px;gap:.1rem .05rem}',
      '.grpbar-in a{font-size:10.5px;padding:.24rem .34rem}}'
    ].join('');
    document.head.appendChild(st);
    (function () {
      var bg = getComputedStyle(document.body).backgroundColor;
      if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = getComputedStyle(document.documentElement).backgroundColor;
      if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = '#12070a';
      bar.style.setProperty('--grpbar-bg', bg);
      bar.style.background = bg;
    })();
    function hdBottom() {
      if (!hd) return 65;
      var t = hd.getBoundingClientRect().top, m = hd.offsetHeight;
      [].forEach.call(hd.querySelectorAll('.hd-in > *, .nav a, .brand, .hd-act'), function (c) {
        var r = c.getBoundingClientRect();
        if (r.height > 0 && r.width > 0 && r.bottom - t > m) m = r.bottom - t;
      });
      return Math.ceil(m);
    }
    function setTop() { bar.style.top = hdBottom() + 'px'; }
    setTop();
    window.addEventListener('resize', setTop);
    window.addEventListener('orientationchange', setTop);
    if (window.ResizeObserver && hd) new ResizeObserver(setTop).observe(hd);
    var last = null;
    function spy() {
      var y = window.scrollY + hdBottom() + bar.offsetHeight + 60, cur = null;
      items.forEach(function (it) { if (it.el.getBoundingClientRect().top + window.scrollY <= y) cur = it; });
      if (!cur) cur = items[0];
      if (cur === last) return;
      last = cur;
      [].forEach.call(box.querySelectorAll('a'), function (a) {
        if (a.getAttribute('href') === '#' + cur.el.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
