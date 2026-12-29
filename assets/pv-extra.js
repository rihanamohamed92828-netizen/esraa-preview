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


/* =========================================================
   البار التاني زي اللايف: مستخبي، وبيظهر بالدوس على عنصر من بار الهيدر
   وفيه عناوين القسم اللي اتضغط بس — شريط واحد متواصل رصاصي
   ========================================================= */
(function () {
  var hd = document.querySelector('header.hd') || document.querySelector('.hd');
  if (!hd) return;
  var nav = hd.querySelector('.nav');
  if (!nav) return;
  var firstA = nav.querySelector('a');
  var firstHref = firstA ? (firstA.getAttribute('href') || '') : '';
  var P = firstHref.replace(/about\/.*$/, '');       /* '' في الرئيسية و'../../' في الصفحات الداخلية */

  var SECS = {
    '/about/': [[P + 'about/#experience', 'الخبرات'], [P + 'about/#conditions', 'المهارات']],
    '/journey/': [[P + 'journey/#s1', 'الاستشارة الأولى'], [P + 'journey/#s2', 'الفحص والتشخيص'],
                  [P + 'journey/#s3', 'خطة العلاج'], [P + 'journey/#s4', 'التهيئة قبل التقويم'],
                  [P + 'journey/#s5', 'تركيب التقويم'], [P + 'journey/#s6', 'المتابعة'],
                  [P + 'journey/#s7', 'الضبط النهائي'], [P + 'journey/#s8', 'إنهاء العلاج'],
                  [P + 'journey/#s9', 'تثبيت النتائج'], [P + 'journey/#s10', 'المتابعة طويلة الأمد']],
    '/services/': [[P + 'services/assessment/', 'الكشف والتشخيص'], [P + 'services/options/', 'أنواع التقويم'],
                   [P + 'services/advanced/', 'التقويم المتقدم'], [P + 'services/early/', 'تقويم الأطفال'],
                   [P + 'services/special/', 'العلاجات التخصصية'], [P + 'services/retention/', 'التثبيت بعد التقويم'],
                   [P + 'services/care/', 'المتابعة والطوارئ']],
    '/problems/': [[P + 'problems/alignment/', 'ترتيب الأسنان'], [P + 'problems/bite/', 'العضة والإطباق'],
                   [P + 'problems/jaw-growth/', 'نمو الفكين'], [P + 'problems/eruption/', 'بزوغ الأسنان'],
                   [P + 'problems/habits/', 'العادات الفموية'], [P + 'problems/smile/', 'جمال الابتسامة']],
    '/before-after/': [[P + 'before-after/', 'قبل وبعد']],
    'faq': [[P + '#faq', 'الأسئلة الشائعة']]
  };

  var bar = document.createElement('nav');
  bar.className = 'pv-subnav';
  bar.setAttribute('aria-label', 'أقسام الموقع');
  var box = document.createElement('div');
  box.className = 'pv-subnav-in';
  bar.appendChild(box);
  if (hd.parentNode) hd.parentNode.insertBefore(bar, hd.nextSibling);
  else document.body.insertBefore(bar, document.body.firstChild);

  var openKey = null;

  function keyFor(a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('about') !== -1) return '/about/';
    if (h.indexOf('journey') !== -1) return '/journey/';
    if (h.indexOf('services') !== -1) return '/services/';
    if (h.indexOf('problems') !== -1) return '/problems/';
    if (h.indexOf('before-after') !== -1) return '/before-after/';
    if (h.indexOf('faq') !== -1) return 'faq';
    return null;
  }

  function close() {
    openKey = null;
    bar.classList.remove('open');
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) { a.setAttribute('aria-expanded', 'false'); });
  }

  function open(key, trigger) {
    openKey = key;
    /* تفاصيل القسم بس، من غير اسم القسم */
    box.innerHTML = SECS[key].map(function (it) { return '<a href="' + it[0] + '">' + it[1] + '</a>'; }).join('');
    bar.classList.add('open');
    var hr = hd.getBoundingClientRect();
    bar.style.setProperty('top', Math.max(0, Math.round(hr.bottom)) + 'px', 'important');
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      a.setAttribute('aria-expanded', a === trigger ? 'true' : 'false');
    });
    window.dispatchEvent(new Event('resize'));
  }

  Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
    var key = keyFor(a);
    if (!key || !SECS[key]) return;
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', function (e) {
      /* الدوس بينقل على الصفحة على طول */
      var wasOpen = openKey === key;
      var mnav = document.getElementById('nav');
      var burger = document.getElementById('burger');
      if (mnav && mnav.classList.contains('open')) {
        mnav.classList.remove('open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
      }
      if (wasOpen) close(); else open(key, a);
    });
  });

  var canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover) {
    var t = null;
    function cancel() { if (t) { clearTimeout(t); t = null; } }
    function later() { cancel(); t = setTimeout(close, 240); }
    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      var key = keyFor(a);
      if (!key || !SECS[key]) return;
      a.addEventListener('mouseenter', function () { cancel(); if (openKey !== key) open(key, a); });
      a.addEventListener('mouseleave', later);
    });
    bar.addEventListener('mouseenter', cancel);
    bar.addEventListener('mouseleave', later);
  }

  document.addEventListener('click', function (e) {
    if (!openKey) return;
    if (e.target.closest('.pv-subnav') || e.target.closest('.nav')) return;
    close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  close();
})();

/* =========================================================
   الهيدر في الموقع ساكن: البارين الثابتين يظهروا بعد ما يختفي
   ========================================================= */
(function () {
  var root = document.documentElement;
  function hdEl() { return document.querySelector('header.hd') || document.querySelector('.hd'); }
  function sync() {
    var hd = hdEl();
    var fixed = hd ? getComputedStyle(hd).position === 'fixed' : false;
    var h = hd ? Math.round(hd.getBoundingClientRect().height) : 0;
    root.classList.toggle('pv-hd-static', !fixed);
    root.style.setProperty('--pv-hdtop', (fixed ? h : 0) + 'px');
    if (h) root.style.setProperty('--hd-h', h + 'px');
    root.classList.toggle('pv-past', window.scrollY > Math.max(h - 2, 24));
  }
  var lastH = -1;
  function tick() {
    var hd = hdEl();
    var h = hd ? Math.round(hd.getBoundingClientRect().height) : 0;
    if (h !== lastH) {
      lastH = h;
      root.style.setProperty('--pv-hdtop', h + 'px');
      if (h) root.style.setProperty('--hd-h', h + 'px');
      var bar = document.querySelector('.pv-bar');
      var nav = document.querySelector('.pv-secnav');
      var navH = nav ? Math.round(nav.getBoundingClientRect().height) : 0;
      var barH = bar ? Math.round(bar.getBoundingClientRect().height) : 0;
      root.style.setProperty('--pv-secnavh', navH + 'px');
      root.style.setProperty('--pv-barh', barH + 'px');
      root.style.setProperty('--pv-bars', navH + barH + 'px');
    }
    root.classList.toggle('pv-past', window.scrollY > Math.max(h - 2, 24));
  }
  sync();
  setTimeout(sync, 300);
  window.addEventListener('resize', sync);
  window.addEventListener('scroll', tick, { passive: true });
})();

/* =========================================================
   بار مجموعات الخدمات / المشكلات: تدوس مجموعة تشوف حالاتها
   ========================================================= */
(function () {
  var meta = document.querySelector('meta[name="pv-assets"]');
  if (!meta) return;
  var assets = meta.getAttribute('content');
  var path = location.pathname;
  var sec = /\/services\/$/.test(path) ? 'services' : (/\/problems\/$/.test(path) ? 'problems' : null);
  if (!sec) return;
  var isEn = function () { return (document.documentElement.lang || 'ar').slice(0, 2) === 'en'; };

  fetch(assets + 'groups.json', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var groups = d[sec] || [];
      if (!groups.length) return;

      var bar = document.createElement('div');
      bar.className = 'pv-gbar';
      var barIn = document.createElement('div');
      barIn.className = 'pv-gbar-in';
      bar.appendChild(barIn);

      var drop = document.createElement('div');
      drop.className = 'pv-gdrop';
      var dropIn = document.createElement('div');
      dropIn.className = 'pv-gdrop-in';
      drop.appendChild(dropIn);

      var open = -1;

      function fill(i) {
        var g = groups[i];
        var html = '<div class="pv-ghead"><h3 data-ar="' + g.name + '" data-en="' + g.name_en + '">' +
          (isEn() ? g.name_en : g.name) + '</h3>' +
          '<a class="pv-gmore" href="' + g.slug + '/"><span data-ar="صفحة المجموعة" data-en="Group page">صفحة المجموعة</span>' +
          ' <span aria-hidden="true">&larr;</span></a></div><div class="pv-gitems">';
        g.items.forEach(function (it) {
          html += '<a class="pv-gitem" href="' + g.slug + '/' + it.slug + '/">' +
            '<span data-ar="' + it.name + '" data-en="' + it.name_en + '">' + (isEn() ? it.name_en : it.name) + '</span>' +
            '<span class="pv-gitem-a" aria-hidden="true">&larr;</span></a>';
        });
        dropIn.innerHTML = html + '</div>';
      }

      function show(i) {
        open = i;
        [].forEach.call(barIn.children, function (b, n) { b.classList.toggle('is-on', n === i); });
        if (i < 0) { drop.classList.remove('is-open'); return; }
        fill(i);
        try { drop.style.top = Math.round(bar.getBoundingClientRect().bottom) + 'px'; } catch (e) {}
        drop.classList.add('is-open');
        measure();
      }

      groups.forEach(function (g, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'pv-gtab';
        b.setAttribute('data-ar', g.name);
        b.setAttribute('data-en', g.name_en);
        b.textContent = isEn() ? g.name_en : g.name;
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          show(open === i ? -1 : i);
        });
        barIn.appendChild(b);
      });

      document.body.appendChild(bar);
      document.body.appendChild(drop);
      document.body.classList.add('pv-hasbar');

      document.addEventListener('click', function (e) {
        if (!drop.contains(e.target) && !bar.contains(e.target)) show(-1);
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') show(-1); });

      function measure() {
        var h = Math.round(bar.getBoundingClientRect().height);
        document.documentElement.style.setProperty('--pv-gbarh', h + 'px');
        var nav = document.querySelector('.pv-secnav');
        var navH = nav ? Math.round(nav.getBoundingClientRect().height) : 0;
        var barOld = document.querySelector('.pv-bar');
        var barH = barOld && getComputedStyle(barOld).display !== 'none' ? Math.round(barOld.getBoundingClientRect().height) : 0;
        document.documentElement.style.setProperty('--pv-bars', (navH + h + barH) + 'px');
      }
      measure();
      window.addEventListener('resize', measure);
      setTimeout(measure, 400);
    })
    .catch(function () {});
})();

/* =========================================================
   سلايدر معرض الصور: الصور جانب بعض، تسحب بإصبعك أو بالماوس
   ========================================================= */
(function () {
  var tracks = [].slice.call(document.querySelectorAll('.gal-cases'));
  if (!tracks.length) return;

  tracks.forEach(function (track) {
    if (track.closest('#gallery-entry')) return; /* معرض الرئيسية: صور جانب بعض بسحب زي اللايف */
    var wrap = track.parentNode;
    if (!wrap.classList.contains('pv-slider')) {
      wrap = document.createElement('div');
      wrap.className = 'pv-slider';
      track.parentNode.insertBefore(wrap, track);
      wrap.appendChild(track);
    }
    var cards = [].slice.call(track.querySelectorAll('.gal-case'));
    if (cards.length < 2) return;

    var rtl = getComputedStyle(track).direction === 'rtl';
    var sign = rtl ? -1 : 1;

    var nav = document.createElement('div');
    nav.className = 'pv-gal-nav';
    var prev = document.createElement('button');
    prev.type = 'button'; prev.className = 'pv-gal-btn'; prev.setAttribute('aria-label', 'السابق');
    prev.innerHTML = '&#8594;';
    var dots = document.createElement('span');
    dots.className = 'pv-gal-dots';
    var next = document.createElement('button');
    next.type = 'button'; next.className = 'pv-gal-btn'; next.setAttribute('aria-label', 'التالي');
    next.innerHTML = '&#8592;';
    nav.appendChild(prev); nav.appendChild(dots); nav.appendChild(next);
    wrap.appendChild(nav);

    var dotEls = cards.map(function (c, i) {
      var d = document.createElement('button');
      d.type = 'button'; d.className = 'pv-gal-dot' + (i === 0 ? ' is-on' : '');
      d.setAttribute('aria-label', 'الحالة ' + (i + 1));
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
      return d;
    });

    function step() {
      var cs = getComputedStyle(track);
      var gap = parseFloat(cs.columnGap || cs.gap) || 0;
      return cards[0].getBoundingClientRect().width + gap;
    }
    function index() {
      var s = step() || 1;
      return Math.max(0, Math.min(cards.length - 1, Math.round(Math.abs(track.scrollLeft) / s)));
    }
    function go(i) {
      i = Math.max(0, Math.min(cards.length - 1, i));
      track.scrollTo({ left: sign * i * step(), behavior: 'smooth' });
    }
    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });

    function syncDots() {
      var i = index();
      dotEls.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
    }
    var raf = 0;
    track.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; syncDots(); });
    }, { passive: true });

    var down = false, startX = 0, startLeft = 0, moved = 0;
    track.addEventListener('pointerdown', function (e) {
      down = true; moved = 0;
      startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add('is-drag');
      try { track.setPointerCapture(e.pointerId); } catch (err) {}
    });
    track.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = Math.abs(dx);
      if (e.pointerType === 'touch' && moved > 4 && e.cancelable) e.preventDefault();
      track.scrollLeft = startLeft - sign * dx;
    });
    function up() {
      if (!down) return;
      down = false;
      track.classList.remove('is-drag');
      go(index());
    }
    track.addEventListener('pointerup', up);
    track.addEventListener('pointercancel', up);
    track.addEventListener('pointerleave', up);
    track.addEventListener('click', function (e) {
      if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; }
    }, true);
  });
})();

/* =========================================================
   الغلاف الجديد: لوجو إنجليزي + زرار الرئيسية + ترتيب البار
   ========================================================= */
(function () {
  var hd = document.querySelector('header.hd') || document.querySelector('.hd');
  if (!hd) return;

  var name = hd.querySelector('.brand-name');
  var sub = hd.querySelector('.brand-sub');
  /* الاسم العربي في البار، والإنجليزي الصغير تحته */
  if (name) {
    name.classList.remove('pv-brand-en');
  }
  if (sub) {
    sub.setAttribute('data-ar', 'Esraa Sabrah');
    sub.setAttribute('data-en', 'Esraa Sabrah');
    sub.textContent = 'Esraa Sabrah';
  }

  /* البار زي اللايف بالظبط: نفس ترتيب اللايف + معرض الصور، ومفيش أي عنصر زيادة */
  var nav = hd.querySelector('.nav');
  if (nav) {
    var want = ['عن الطبيبة', 'رحلة العلاج', 'الخدمات', 'المشكلات', 'أسئلة', 'معرض الصور'];
    var links = [].slice.call(nav.children).filter(function (l) { return l.tagName === 'A'; });
    links.forEach(function (l) {
      var k = (l.getAttribute('data-ar') || l.textContent || '').trim();
      if (want.indexOf(k) === -1) l.style.setProperty('display', 'none', 'important');
    });
    links.sort(function (a, b) {
      var ia = want.indexOf((a.getAttribute('data-ar') || a.textContent || '').trim());
      var ib = want.indexOf((b.getAttribute('data-ar') || b.textContent || '').trim());
      if (ia < 0) ia = 99;
      if (ib < 0) ib = 99;
      return ia - ib;
    });
    links.forEach(function (l) { nav.appendChild(l); });
    var stray = nav.querySelector('.pv-home');
    if (stray && stray.parentNode) stray.parentNode.removeChild(stray);
  }

  var tag = document.querySelector('.pv-tag span');
  if (tag) {
    tag.setAttribute('data-ar', 'لابستامه أجمل .. مدى الحياة');
    tag.setAttribute('data-en', 'For a more beautiful smile .. for life');
    tag.textContent = 'لابستامه أجمل .. مدى الحياة';
  }
})();

  /* على الموبايل: البار بيتزحلق أفقي بدل ما الكلام يلزق في بعضه */
  (function () {
    var nav = document.querySelector('.hd .nav');
    if (!nav) return;
    function fit() {
      var small = window.innerWidth <= 899;
      var set = function (el, prop, val) {
        if (small) el.style.setProperty(prop, val, 'important');
        else el.style.removeProperty(prop);
      };
      set(nav, 'gap', '.5rem');
      set(nav, 'justify-content', 'flex-start');
      set(nav, 'flex-wrap', 'nowrap');
      set(nav, 'overflow-x', 'auto');
      [].forEach.call(nav.children, function (a) {
        set(a, 'flex', '0 0 auto');
        set(a, 'padding-inline', '.12rem');
        set(a, 'margin-inline', '.14rem');
      });
    }
    fit();
    window.addEventListener('resize', fit);
  })();

/* صفحات التصنيف: بار الأنواع كامل العرض وثابت، والبار القديم يختفي */
(function () {
  var types = document.querySelector('.pv-types');
  if (!types) return;
  document.body.classList.add('pv-hasbar');
  function measure() {
    var h = Math.round(types.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--pv-typesh', h + 'px');
    var nav = document.querySelector('.pv-secnav');
    var navH = nav ? Math.round(nav.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--pv-bars', (navH + h) + 'px');
  }
  measure();
  window.addEventListener('resize', measure);
  setTimeout(measure, 400);
})();

/* زر «شوف الصور»: يعرض/يخفي صور الحالات جانب بعض */
(function () {
  var btn = document.getElementById('galOpen');
  var row = document.getElementById('galRow');
  if (!btn || !row) return;
  function label() {
    var en = (document.documentElement.lang || 'ar').slice(0, 2) === 'en';
    btn.textContent = row.hidden ? (en ? 'Show the photos' : 'شوف الصور')
                                 : (en ? 'Hide the photos' : 'اقفل الصور');
    btn.setAttribute('aria-expanded', row.hidden ? 'false' : 'true');
  }
  btn.addEventListener('click', function () {
    row.hidden = !row.hidden;
    label();
    if (!row.hidden) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  document.addEventListener('pv:lang', label);
  label();
})();

/* pv-galRowDrag: صف صور الحالات في الرئيسية يتسحب بالماوس كمان (اللمس بيتسحب طبيعي) */
(function () {
  var row = document.getElementById('galRow');
  if (!row) return;
  var down = false, x0 = 0, l0 = 0, moved = 0;
  row.addEventListener('pointerdown', function (e) {
    down = true; x0 = e.clientX; l0 = row.scrollLeft; moved = 0;
    row.style.cursor = 'grabbing';
    row.style.userSelect = 'none';
    if (e.cancelable) e.preventDefault();
    try { row.setPointerCapture(e.pointerId); } catch (err) {}
  });
  row.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - x0;
    moved = Math.abs(dx);
    if (moved > 3) e.preventDefault();
    var rtl = getComputedStyle(row).direction === 'rtl';
    row.scrollLeft = l0 - (rtl ? -1 : 1) * dx;
  });
  function up() { down = false; row.style.cursor = ''; row.style.userSelect = ''; }
  row.addEventListener('pointerup', up);
  row.addEventListener('pointerleave', up);
  row.addEventListener('pointercancel', up);
  row.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
})();


/* =========================================================
   بار الخدمات: ظاهر ثابت في صفحات الخدمات، وعناصره بتنقل على طول
   ========================================================= */
(function () {
  var bar = document.querySelector('.pv-subnav');
  if (!bar) return;
  var _a0 = document.querySelector('.hd .nav a');
  var P = _a0 ? (_a0.getAttribute('href') || '').replace(/about\/.*$/, '') : '';
  var MAP = {
    '/services/': [[P + 'services/assessment/', 'الكشف والتشخيص'], [P + 'services/options/', 'أنواع التقويم'],
                   [P + 'services/advanced/', 'التقويم المتقدم'], [P + 'services/early/', 'تقويم الأطفال'],
                   [P + 'services/special/', 'العلاجات التخصصية'], [P + 'services/retention/', 'التثبيت بعد التقويم'],
                   [P + 'services/care/', 'المتابعة والطوارئ']],
    '/problems/': [[P + 'problems/alignment/', 'ترتيب الأسنان'], [P + 'problems/bite/', 'العضة والإطباق'],
                   [P + 'problems/jaw-growth/', 'نمو الفكين'], [P + 'problems/eruption/', 'بزوغ الأسنان'],
                   [P + 'problems/habits/', 'العادات الفموية'], [P + 'problems/smile/', 'جمال الابتسامة']],
    '/journey/': [[P + 'journey/#s1', 'الاستشارة الأولى'], [P + 'journey/#s2', 'الفحص والتشخيص'],
                  [P + 'journey/#s3', 'خطة العلاج'], [P + 'journey/#s4', 'التهيئة قبل التقويم'],
                  [P + 'journey/#s5', 'تركيب التقويم'], [P + 'journey/#s6', 'المتابعة']]
  };
  var path = location.pathname;
  var key = path.indexOf('/services/') !== -1 ? '/services/'
          : path.indexOf('/problems/') !== -1 ? '/problems/'
          : path.indexOf('/journey/') !== -1 ? '/journey/' : null;
  if (!key) return;
  var box = bar.querySelector('.pv-subnav-in');
  if (!box) return;
  var hd = document.querySelector('header.hd') || document.querySelector('.hd');
  box.innerHTML = MAP[key].map(function (it) { return '<a href="' + it[0] + '">' + it[1] + '</a>'; }).join('');
  /* بار واحد بس: بار الأنواع اللي جوه الصفحة هو الظاهر */
  function place() {
    var h = hd ? Math.round(hd.getBoundingClientRect().height) : 0;
    bar.style.setProperty('top', h + 'px', 'important');
    document.documentElement.style.setProperty('--pv-autoh', Math.round(h + bar.getBoundingClientRect().height) + 'px');
  }
  place();
  setTimeout(place, 250);
  window.addEventListener('resize', place);
  document.addEventListener('click', function (e) { if (!e.target.closest('.pv-subnav')) return; }, true);
})();

/* pv-langsync: bars, group cards and the gallery slider follow the page language */
(function () {
  function apply() {
    var en = document.documentElement.lang === "en";
    var sel = ".pv-secnav [data-ar],.pv-bar [data-ar],.pv-ghead [data-ar],.pv-gmore [data-ar],.pv-glist [data-ar],.pv-slider [data-ar],.pv-home [data-ar],.pv-sld [data-ar]";
    document.querySelectorAll(sel).forEach(function (el) {
      var v = el.getAttribute(en ? "data-en" : "data-ar");
      if (v !== null) el.textContent = v;
    });
  }
  document.addEventListener("pv:lang", apply);
  setTimeout(apply, 0); setTimeout(apply, 400); setTimeout(apply, 1200);
})();


/* =========================================================
   FIX · طبقة واحدة بس: البار الثابت بيقعد تحت الهيدر بالظبط،
   ولما الهيدر يطلع مع السكرول البار يفضل ثابت في أول الشاشة (top:0).
   مفيش أي احتمال تراكب لأن المكان بيتقاس لايف من rect الهيدر.
   ========================================================= */
(function () {
  var hd = document.querySelector('.hd');
  if (!hd) return;
  var mq = window.matchMedia('(max-width:899px)');
  var bars = [];
  var lastKey = '';

  function collect() {
    var list = document.querySelectorAll('.pv-bar,.pv-types,.pv-gbar,.pv-secbar');
    bars = [];
    for (var i = 0; i < list.length; i++) {
      list[i].classList.add('pv-fixbar');
      bars.push(list[i]);
    }
  }

  function place() {
    var mobile = mq.matches;
    var hb = Math.round(hd.getBoundingClientRect().bottom);
    var h = Math.round(hd.getBoundingClientRect().height);
    var top = Math.max(0, hb);
    for (var i = 0; i < bars.length; i++) {
      if (mobile) bars[i].style.top = top + 'px';
      else bars[i].style.top = '';
    }
    document.documentElement.style.setProperty('--pv-hdtop', top + 'px');
    document.documentElement.style.setProperty('--hd-h', h + 'px');
    document.documentElement.style.setProperty('--pv-secnavh', '0px');
    document.documentElement.style.setProperty('--pv-bars', '0px');
    var extra = 0;
    var gb = document.querySelector('.pv-gbar.pv-fixbar');
    if (gb && mobile) extra = Math.round(gb.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--pv-bars', extra + 'px');
    if (h) document.body.style.paddingTop = (h + extra) + 'px';
  }

  function loop() {
    collect();
    place();
  }

  var raf = 0;
  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; place(); });
  }

  loop();
  [60, 200, 600, 1400, 2600].forEach(function (t) { setTimeout(loop, t); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', loop);
  if (mq.addEventListener) mq.addEventListener('change', loop);
  window.addEventListener('load', loop);
  if (window.ResizeObserver) { new ResizeObserver(place).observe(hd); }
  if (window.MutationObserver) {
    var mo = new MutationObserver(function () { loop(); });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  document.addEventListener('pv:lang', function () { setTimeout(loop, 120); });
  window.pvPlaceBars = loop;
})();


/* =========================================================
   FIX · صفحة الأنواع (شبكة المربعات) اتشالت: البار بقى هو اللي
   بيتنقل بين مجموعات القسم، وكل مجموعة تفتح أول نوع فيها.
   ========================================================= */
(function () {
  var m = location.pathname.match(/\/(services|problems)\/([^\/]+)\//);
  if (!m) return;
  var sec = m[1], cur = m[2];
  var strip = document.querySelector('.pv-bar-strip');
  if (!strip) return;
  var sc = document.querySelector('script[src*="pv-extra.js"]');
  var assets = sc ? sc.getAttribute('src').replace(/pv-extra\.js.*$/, '') : '';
  var base = assets.replace(/assets\/?$/, '') + sec + '/';
  fetch(assets + 'groups.json', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var groups = d[sec] || [];
      if (!groups.length) return;
      var box = document.createElement('div');
      box.className = 'pv-gtabs';
      groups.forEach(function (g) {
        var a = document.createElement('a');
        a.className = 'pv-gtab' + (g.slug === cur ? ' is-on' : '');
        a.href = base + g.slug + '/' + g.items[0].slug + '/';
        a.setAttribute('data-ar', g.name);
        a.setAttribute('data-en', g.name_en);
        a.textContent = g.name;
        box.appendChild(a);
      });
      strip.parentNode.insertBefore(box, strip);
      if (window.pvPlaceBars) window.pvPlaceBars();
    })
    .catch(function () {});
})();


/* FIX: بار الأقسام في كل صفحة (زي الأصل) */
(function () {
  if (document.querySelector('.pv-bar,.pv-types,.pv-gbar')) return;
  var main = document.querySelector('main');
  if (!main) return;
  var secs = [].slice.call(main.querySelectorAll('section[id],article[id]')).filter(function (s) {
    return s.querySelector('h1,h2');
  });
  if (!secs.length) return;
  var bar = document.createElement('div');
  bar.className = 'pv-secbar pv-fixbar';
  var inn = document.createElement('div');
  inn.className = 'pv-secbar-in';
  secs.forEach(function (s) {
    var h = s.querySelector('h1,h2');
    var a = document.createElement('a');
    a.href = '#' + s.id;
    a.textContent = (h.textContent || '').trim().slice(0, 34);
    var ar = h.getAttribute('data-ar'), en = h.getAttribute('data-en');
    if (ar) a.setAttribute('data-ar', ar);
    if (en) a.setAttribute('data-en', en);
    inn.appendChild(a);
  });
  bar.appendChild(inn);
  document.body.appendChild(bar);
  if (window.pvPlaceBars) setTimeout(window.pvPlaceBars, 60);
})();


/* FIX: بار المجموعات في صفحة كل الخدمات/المشكلات */
(function () {
  var list = document.querySelector('.pv-list');
  if (!list) return;
  var groups = [].slice.call(list.querySelectorAll('.pv-list-g,.pv-gcard'));
  if (!groups.length) return;
  var bar = document.createElement('div');
  bar.className = 'pv-gbar pv-fixbar';
  var inn = document.createElement('div');
  inn.className = 'pv-gbar-in';
  var chips = groups.map(function (g, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pv-gtab' + (i === 0 ? ' is-on' : '');
    var h = g.querySelector('.pv-list-h,.pv-gcard-name');
    b.textContent = h ? h.textContent.trim() : ('#' + i);
    b.addEventListener('click', function () {
      groups.forEach(function (x) { x.classList.remove('is-open'); });
      chips.forEach(function (c) { c.classList.remove('is-on'); });
      g.classList.add('is-open');
      b.classList.add('is-on');
      var top = g.getBoundingClientRect().top + window.scrollY - 150;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
    inn.appendChild(b);
    return b;
  });
  bar.appendChild(inn);
  document.body.appendChild(bar);
  if (window.pvPlaceBars) setTimeout(window.pvPlaceBars, 80);
})();
