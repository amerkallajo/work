// Shared helper for every hosted demo: restores deep links and adds the portfolio ribbon.
(function () {
  var base = (document.currentScript && document.currentScript.dataset.base) || '/work/';
  try {
    var to = sessionStorage.getItem('work:spa');
    if (to) { sessionStorage.removeItem('work:spa'); if (to.indexOf(base) === 0) history.replaceState(null, '', to); }
  } catch (e) {}
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = function () { return Promise.reject(new Error('Service worker disabled in portfolio demo')); }; } catch (e) {}
  // Server endpoints do not exist on a static host; keep stray same-origin API calls from looking like real submissions.
  var api = function (u) { try { var p = new URL(u, location.href); return p.origin === location.origin && /^\/(api|\.netlify)\//.test(p.pathname); } catch (e) { return false; } };
  var f = window.fetch;
  if (f) window.fetch = function (i, o) {
    var u = typeof i === 'string' ? i : (i && i.url) || String(i);
    if (api(u)) return Promise.resolve(new Response(JSON.stringify({ ok: false, error: 'Portfolio demo: no server is connected.', message: 'Portfolio demo: no server is connected.' }), { status: 503, headers: { 'content-type': 'application/json' } }));
    return f.apply(this, arguments);
  };
  // Root-relative links written for the original domain are mapped into this demo's folder.
  document.addEventListener('click', function (e) {
    var a = e.composedPath && e.composedPath().find(function (n) { return n.tagName === 'A'; });
    if (!a || a.target === '_blank' || e.defaultPrevented || a.hostname !== location.hostname || a.pathname.indexOf('/work/') === 0 || !a.closest || a.getRootNode() !== document) return;
    e.preventDefault(); location.href = base.slice(0, -1) + a.pathname + a.search + a.hash;
  });
  if (window.self !== window.top || /[?&]noribbon/.test(location.search)) return;
  function ribbon() {
    if (document.getElementById('ak-ribbon')) return;
    try { if (sessionStorage.getItem('work:ribbon') === 'off') return; } catch (e) {}
    // Keep visitors in the language of the referring portfolio. Direct visits
    // use their browser preference. No referrer or contact data is stored.
    var lang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    try {
      if (document.referrer) {
        var from = new URL(document.referrer);
        if (from.origin === location.origin) {
          var match = from.pathname.match(/^\/(?:portfolio\/)?(en|de)(?:\/|$)/);
          if (match) lang = match[1];
          else if (/^\/(?:ar\/|product\/|case-studies\/|$)/.test(from.pathname)) lang = 'ar';
          else if (from.pathname.indexOf(base) === 0) lang = sessionStorage.getItem('work:lang') || lang;
        }
      }
      sessionStorage.setItem('work:lang', lang);
    } catch (e) {}
    var labels = {
      en: ['Portfolio', 'Demo', 'Hide demo link', '/portfolio/en/'],
      de: ['Portfolio', 'Demo', 'Demo-Link ausblenden', '/portfolio/de/'],
      ar: ['أعمال عامر', 'تجريبي', 'إخفاء رابط العرض', '/']
    };
    if (!Object.hasOwn(labels, lang)) lang = 'en';
    var copy = labels[lang];
    var host = document.createElement('div');
    host.id = 'ak-ribbon';
    var r = host.attachShadow({ mode: 'open' });
    r.innerHTML = '<style>' +
      ':host{all:initial;position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147483000}' +
      (base === '/work/riwaq-medical/' ? '@media(max-width:1000px){:host{bottom:calc(80px + env(safe-area-inset-bottom))}}' : '') +
      'div{display:flex;align-items:stretch;background:#141322f5;color:#fdfcff;border:1px solid #ffffff3d;border-radius:22px;font:600 12px/1.1 Tahoma,Arial,sans-serif;box-shadow:0 3px 14px #15142926}' +
      'a,button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;min-height:38px;border-radius:22px}' +
      'a{padding:0 9px 0 12px;gap:7px}b{color:#d8ceff;font-size:11px;font-weight:500}button{width:38px;font:18px Arial;border-inline-start:1px solid #ffffff33}' +
      'a:hover,button:hover{background:#5433bb;color:white}a:focus-visible,button:focus-visible{outline:3px solid #9074ff;outline-offset:2px}' +
      '@media(max-width:700px){div.small:not(:focus-within) a{padding:0;width:38px}div.small:not(:focus-within) :is(span,b){display:none}}' +
      '</style><div><a><svg width="15" height="15" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 10H3m6-6-6 6 6 6"/></svg><span></span><b></b></a><button type="button">×</button></div>';
    var bar = r.querySelector('div');
    bar.lang = lang;
    bar.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (lang === 'ar') r.querySelector('svg').style.transform = 'scaleX(-1)';
    var link = r.querySelector('a');
    link.href = 'https://amerkallajo.github.io' + copy[3] + '#work';
    link.setAttribute('aria-label', copy[0] + ' · ' + copy[1]);
    r.querySelector('span').textContent = copy[0];
    r.querySelector('b').textContent = copy[1];
    var button = r.querySelector('button');
    button.setAttribute('aria-label', copy[2]);
    button.onclick = function () { host.remove(); try { sessionStorage.setItem('work:ribbon', 'off'); } catch (e) {} };
    document.documentElement.appendChild(host);
    setTimeout(function () { bar.classList.add('small'); }, 3600);
  }
  if (document.readyState === 'complete') setTimeout(ribbon, 600); else addEventListener('load', function () { setTimeout(ribbon, 600); });
})();
