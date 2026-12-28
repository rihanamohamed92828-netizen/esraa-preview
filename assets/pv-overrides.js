/* pv-overrides.js — the images Rihana changed from the hidden panel */
(function () {
  var local = {};
  try { local = JSON.parse(localStorage.getItem('pv_img_over') || '{}'); } catch (e) {}

  var sc = document.currentScript || document.querySelector('script[src*="pv-overrides.js"]');
  var base = sc ? sc.src.replace(/assets\/pv-overrides\.js.*$/, '') : '';

  function apply(remote) {
    var map = {}, k;
    for (k in remote) map[k] = remote[k];
    for (k in local) map[k] = local[k];
    if (!Object.keys(map).length) return;
    var imgs = document.querySelectorAll('img'), i, m;
    for (i = 0; i < imgs.length; i++) {
      m = (imgs[i].getAttribute('src') || '').match(/img\/(services\/[^?#]+)/);
      if (m && map[m[1]]) imgs[i].src = map[m[1]];
    }
  }

  fetch(base + 'assets/img-overrides.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .catch(function () { return {}; })
    .then(apply);
})();
