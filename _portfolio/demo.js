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
    var host = document.createElement('div');
    host.id = 'ak-ribbon'; host.setAttribute('dir', 'ltr'); host.setAttribute('lang', 'en');
    var r = host.attachShadow({ mode: 'open' });
    r.innerHTML = '<style>:host{all:initial;position:fixed;left:12px;bottom:12px;z-index:2147483000}div{display:flex;align-items:stretch;font:600 12px/1 Consolas,ui-monospace,monospace;box-shadow:0 2px 14px rgba(0,0,0,.35)}a,button{all:unset;box-sizing:border-box;cursor:pointer;padding:11px 12px;background:#11120f;color:#f1efe8}a:hover,button:hover{background:#ed5b35;color:#11120f}a:focus-visible,button:focus-visible{outline:3px solid #ed5b35;outline-offset:2px}button{border-left:1px solid #44463e}</style><div><a href="https://amerkallajo.github.io/#work">\u2190 Amer Kallajo \u00b7 demo</a><button type="button" aria-label="Hide portfolio ribbon">\u00d7</button></div>';
    r.querySelector('button').onclick = function () { host.remove(); try { sessionStorage.setItem('work:ribbon', 'off'); } catch (e) {} };
    document.documentElement.appendChild(host);
  }
  if (document.readyState === 'complete') setTimeout(ribbon, 600); else addEventListener('load', function () { setTimeout(ribbon, 600); });
})();
