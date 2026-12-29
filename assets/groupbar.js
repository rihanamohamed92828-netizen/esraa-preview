/* her word (12:44 AM, item 3): on the services and problems lists a bar stays
   with her as she scrolls; tapping a name opens that group and takes her to it. */
(function () {
  function build() {
    var groups = [].slice.call(document.querySelectorAll('details.group[id]'));
    if (!groups.length) return;
    var main = document.querySelector('main') || document.body;
    var bar = document.createElement('nav');
    bar.className = 'grpbar';
    bar.setAttribute('aria-label', 'أقسام الصفحة');
    var box = document.createElement('div');
    box.className = 'grpbar-in';
    groups.forEach(function (g) {
      var nm = g.querySelector('.group-nm');
      var a = document.createElement('a');
      a.href = '#' + g.id;
      a.textContent = nm ? nm.textContent.trim() : g.id;
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        g.open = true;
        var y = g.getBoundingClientRect().top + window.scrollY - (bar.offsetHeight + 72);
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
      '.grpbar{position:sticky;top:64px;z-index:40;margin:0 auto;max-width:100%;',
      'background:rgba(12,5,7,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);',
      'border-bottom:1px solid rgba(246,237,234,.10)}',
      '.grpbar-in{display:flex;align-items:center;gap:.1rem;overflow-x:auto;scrollbar-width:none;',
      'padding:.35rem 10px;max-width:1440px;margin:0 auto}',
      '.grpbar-in::-webkit-scrollbar{display:none}',
      '.grpbar-in a{flex:0 0 auto;color:rgba(246,237,234,.80);text-decoration:none;font-weight:600;',
      'font-size:11.5px;padding:.34rem .5rem;white-space:nowrap;border:0;border-bottom:1.5px solid transparent}',
      '.grpbar-in a:hover,.grpbar-in a:focus-visible{color:#f6edea}',
      '.grpbar-in a[aria-current]{color:#f7dc9f;border-bottom-color:rgba(233,178,73,.75)}',
      'details.group{scroll-margin-top:120px}'
    ].join('');
    document.head.appendChild(st);

    var last = null;
    function spy() {
      var y = window.scrollY + 140, cur = null;
      groups.forEach(function (g) { if (g.getBoundingClientRect().top + window.scrollY <= y) cur = g; });
      if (!cur) cur = groups[0];
      if (cur === last) return;
      last = cur;
      [].forEach.call(box.querySelectorAll('a'), function (a) {
        if (a.getAttribute('href') === '#' + cur.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
