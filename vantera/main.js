import {
  defaults,
  prices,
  views,
  trims,
  categories,
  change,
  encode,
  decode,
  total,
  data,
  parseGarage,
} from './car.mjs';
const params = new URLSearchParams(location.search);
const lang = ['de', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en';
const root = document.documentElement,
  rtl = lang === 'ar',
  dir = rtl ? -1 : 1;
root.lang = lang;
root.dir = rtl ? 'rtl' : 'ltr';
const t = (await import(`./${lang}.js`)).default;
const $ = (s, node = document) => node.querySelector(s),
  all = (s, node = document) => Array.from(node.querySelectorAll(s));
const main = $('main'),
  head = $('#head'),
  menu = $('#menu'),
  viewer = $('#viewer'),
  notice = $('#notice');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const study =
  'https://amerkallajo.github.io/' + (rtl ? '' : 'portfolio/' + lang + '/') + 'case-studies/vantera/';
const storeKey = 'vantera.sola.v1';
let spec = decode(params.get('spec')) || defaults(),
  saved = [],
  temporary = false;
try {
  saved = parseGarage(localStorage.getItem(storeKey));
} catch {
  temporary = true;
}
let route,
  angle = 'front',
  category = 'trim',
  cleanup = () => {},
  generation = 0,
  confirmAction = null;
const money = new Intl.NumberFormat({ de: 'de-DE', en: 'en-IE', ar: 'ar-AE-u-nu-latn' }[lang], {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});
const eur = (n) => money.format(n);
const cost = (n) => `<bdi class="money">${eur(n)}</bdi>`;
const words = {
  paint: t.paints,
  wheel: t.wheels,
  cabin: t.cabins,
  extras: t.optionNames,
  trim: { gt: 'Sola GT', gts: 'Sola GTS' },
};
const model = (s = spec) => words.trim[s.trim];
const factKeys = ['distance', 'sprint', 'power'];
function fact(k, s = spec) {
  const v = data(s)[k],
    u = t.units;
  if (k === 'drive') return t[v];
  if (k === 'seats') return v;
  const units = {
    distance: u.km,
    power: u.power,
    sprint: u.s,
    speed: u.speed,
    battery: u.energy,
    charge: u.min,
  };
  return (lang === 'de' ? String(v).replace('.', ',') : v) + ' ' + units[k];
}
const paths = {
  arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  out: '<path d="M5 19 19 5M6 5h13v13"/>',
  back: '<path d="M21 12H3m7-7-7 7 7 7"/>',
  plus: '<path d="M12 3v18M3 12h18"/>',
  x: '<path d="M5 5l14 14m0-14L5 19"/>',
  down: '<path d="M12 2v20M5 15l7 7 7-7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 9h18M3 15h18"/>',
  save: '<path d="M6 3.5h12v17l-6-4-6 4z"/>',
  menu: '<path d="M1 8h22M1 16h22"/>',
  expand: '<path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/>',
  check: '<path d="m3.5 12 5.5 5.5 11-11"/>',
  print: '<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6z"/>',
  share:
    '<path d="m9 15 6-6m-2-3 2-2a4.25 4.25 0 0 1 6 6l-4 4c-2 2-4 2-6 0m0 4-2 2a4.25 4.25 0 0 1-6-6l4-4c2-2 4-2 6 0"/>',
  download: '<path d="M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6"/>',
  chair: '<path d="m3 3 2 6 1 6a5 5 0 0 0 5 4h9m-12-5-1-4m3 5h10v2m-11 3v1h9v-1"/>',
  reset: '<path d="M4 10A8.3 8.3 0 1 1 5 17M4 4v6h6"/>',
};
const ico = (k) =>
  `<svg class="icon i-${k}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${paths[k]}</svg>`;
const link = (k, s = t.nav[k], cls = '') => `<a href="#${k}" class="${cls}">${s}</a>`;
const cta = (k, s = t.nav[k], cls = '') => link(k, s + ico('arrow'), 'btn ' + cls);
const button = (op, text, cls = '') => `<button data-do="${op}" class="${cls}">${text}</button>`;
const disk = (op, label, icon) =>
  `<button class="disk" data-do="${op}" aria-label="${label}" title="${label}">${ico(icon)}</button>`;
const close = disk('close', t.close, 'x');
const logo = `<a href="#home" class="logo" dir="ltr" aria-label="Vantera · ${t.nav.home}"><img src="media/mark.svg" alt="" width="58" height="26"><span>VANTERA</span></a>`;
const locales = Object.entries({ en: 'English', de: 'Deutsch', ar: 'العربية' })
  .map(
    ([k, v]) => `<a lang="${k}" data-locale="${k}" ${k === lang ? 'aria-current="true"' : ''}>${v}</a>`,
  )
  .join('');
const pages = ['home', 'design', 'performance', 'range'];
const num = (i) => String(i + 1).padStart(2, '0');
const label = (s) => `<span class="label">${s}</span>`;
const photo = (k, pre = false) =>
  `<img src="media/${k}.webp" alt="${t.alt[k] || t.alt.cabin}" ${pre ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
function shell() {
  $('#skip').textContent = t.skip;
  $('#skip').onclick = (e) => {
    e.preventDefault();
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  head.innerHTML = `<div class="bar">${logo}<nav aria-label="${t.navLabel}">${pages.map((k) => link(k)).join('')}</nav>
 <div class="tools"><details class="lang"><summary aria-label="${t.language} · ${lang.toUpperCase()}" dir="ltr">${ico('globe')}${lang.toUpperCase()}${ico('chevron')}</summary><div>${locales}</div></details>
 <a href="#garage" class="garage-link" aria-label="${t.nav.garage}" title="${t.nav.garage}">${ico('save')}<span></span></a>
 ${link('build', t.nav.build + ico('out'), 'btn header-cta')}${disk('menu', t.open, 'menu')}</div></div>`;
  menu.setAttribute('aria-label', t.navLabel);
  menu.innerHTML = `<div class="bar">${logo}${close}</div><nav>${[...pages, 'build', 'garage'].map((k) => link(k, t.nav[k] + ico('arrow'))).join('')}</nav><div class="languages">${locales}</div>`;
  $('#foot').innerHTML =
    `<div class="rail"><div class="foot-top">${logo}${button('top', t.top + ico('down'), 'line')}</div>
 <div class="links"><nav>${[...pages, 'build', 'garage'].map((k) => link(k)).join('')}</nav><div class="languages">${locales}</div></div>
 <div class="foot-end">${button('about', t.about)}<span>${t.credit} <a href="${study}">${t.author} ${ico('out')}</a></span></div></div>`;
  const langSelect = $('.lang');
  for (const e of ['click', 'focusin'])
    document.addEventListener(e, (ev) => {
      if (!langSelect.contains(ev.target)) langSelect.open = false;
    });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && langSelect.open) {
      langSelect.open = false;
      $('summary', langSelect).focus();
    }
  });
  for (const dialog of [viewer, menu, notice]) {
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        dialog.close();
    });
    dialog.onclose = () => {
      if (dialog !== menu) dialog.replaceChildren();
    };
  }
}
const renders = new WeakMap();
async function picture(host, view, s = spec) {
  const token = {};
  renders.set(host, token);
  const inside = view === 'cabin';
  const plain = inside || (s.paint === 'garnet' && s.wheel === 'tour');
  const key = inside ? s.cabin : view + '-' + s.paint + '-' + s.wheel;
  const alt =
    model(s) + ' · ' + t.viewNames[view] + ' · ' + (inside ? t.cabins[s.cabin] : t.paints[s.paint]);
  host.setAttribute('aria-label', alt);
  if (host.dataset.shown === key) {
    host.removeAttribute('aria-busy');
    return;
  }
  host.setAttribute('aria-busy', 'true');
  let img;
  if (plain) {
    img = new Image();
    img.alt = '';
    img.src = 'media/' + (inside ? s.cabin : view) + '.webp';
    await img.decode().catch(() => {});
  } else {
    img = document.createElement('canvas');
    const { paint } = await import('./finish.js');
    if (renders.get(host) !== token) return;
    await paint(img, view, s.paint, s.wheel);
  }
  if (renders.get(host) !== token || !host.isConnected) return;
  const old = host.lastElementChild;
  if (old) host.replaceChildren(old);
  host.append(img);
  host.dataset.shown = key;
  host.removeAttribute('aria-busy');
  if (old && !still.matches) {
    const fx = img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
    fx.finished.then(() => old.remove()).catch(() => {});
  } else old?.remove();
}
const renderBox = (cls = '') => `<div class="render ${cls}" role="img"></div>`;
const arrows = () => disk('prev', t.previous, 'back') + disk('next', t.next, 'arrow');
function swatches() {
  return `<div class="colors" role="group" aria-label="${t.paint}">${Object.keys(prices.paint)
    .map(
      (id) =>
        `<button class="chip" data-paint="${id}" aria-pressed="${spec.paint === id}" aria-label="${t.paints[id]}" title="${t.paints[id]}"><i class="swatch ${id}"></i></button>`,
    )
    .join('')}</div>`;
}
function hero() {
  return `<section class="hero" aria-label="${t.nav.home}"><div class="hero-photo stage">${renderBox('vehicle')}</div>
 <div class="intro">${label(t.hero)}<h1 dir="ltr"></h1><p class="from"></p></div>
 <div class="hero-arrows">${arrows()}</div>
 <div class="hero-base">
 <div class="index"><span class="digits" dir="ltr"></span><span class="angle"></span></div>
 <div class="palette">${swatches()}<span class="paint-name" aria-live="polite"></span></div>
 <div class="hero-actions">${button('expand', ico('expand') + `<span>${t.show}</span>`, 'line')}</div>
 </div></section>`;
}
function updateHero() {
  const h = $('.hero');
  if (!h) return;
  $('[data-do=expand]', h).setAttribute('aria-label', t.show);
  $('h1', h).textContent = model();
  $('.from', h).innerHTML =
    (encode(spec) === encode(defaults()) ? t.from : t.configured) + ' ' + cost(total(spec));
  $('.digits', h).innerHTML = num(views.indexOf(angle)) + ' <i></i> 03';
  $('.angle', h).textContent = t.viewNames[angle];
  for (const c of all('[data-paint]', h))
    c.setAttribute('aria-pressed', spec.paint === c.dataset.paint);
  $('.paint-name', h).textContent = t.paints[spec.paint];
  picture($('.vehicle', h), angle);
}
function gestures(stage) {
  let p;
  stage.addEventListener('touchstart', (e) => (p = e.touches[0]), { passive: true });
  stage.addEventListener(
    'touchend',
    (e) => {
      if (!p) return;
      const end = e.changedTouches[0];
      if (Math.abs(end.clientX - p.clientX) > Math.max(46, Math.abs(end.clientY - p.clientY) * 1.6))
        turn(p.clientX > end.clientX ? dir : -dir);
      p = null;
    },
    { passive: true },
  );
}

function langLinks() {
  const url = new URL(location.href);
  if (encode(spec) === encode(defaults())) url.searchParams.delete('spec');
  else url.searchParams.set('spec', encode(spec));
  if (location.href !== url.href) history.replaceState(history.state, '', url);
  for (const a of all('[data-locale]')) {
    url.searchParams.set('lang', a.dataset.locale);
    a.href = url.href;
  }
}
function counter() {
  $('.garage-link span').textContent = saved.length || '';
  $('.garage-link').setAttribute(
    'aria-label',
    t.nav.garage + (saved.length ? ' · ' + saved.length : ''),
  );
}
function turn(delta) {
  const set = viewer.open || route === 'build' ? [...views, 'cabin'] : views;
  angle = set[(set.indexOf(angle) + delta + set.length) % set.length];
  if (viewer.open) updateViewer();
  else if (route === 'home') updateHero();
  else updateStage();
}
function updateViewer() {
  $('.view-text', viewer).textContent = t.viewNames[angle];
  picture($('.render', viewer), angle);
}
function expand() {
  viewer.setAttribute('aria-label', model());
  viewer.innerHTML = `<div class="view-head"><span>${model()}</span>${close}</div>${renderBox('big')}<div class="view-controls">${disk('prev', t.previous, 'back')}<span class="view-text" aria-live="polite"></span>${disk('next', t.next, 'arrow')}</div>`;
  gestures($('.render', viewer));
  viewer.showModal();
  updateViewer();
}
viewer.addEventListener('close', () => {
  if (route === 'home') {
    if (angle === 'cabin') angle = 'front';
    updateHero();
  }
  if (route === 'build') updateStage();
});
function pop(heading, body, ok) {
  confirmAction = ok;
  notice.setAttribute('aria-label', heading);
  notice.innerHTML = `<div class="split"><h2>${heading}</h2>${close}</div>${body}`;
  if (!notice.open) notice.showModal();
}
function page(savedState) {
  cleanup();
  cleanup = () => {};
  generation++;
  route = location.hash.slice(1);
  if (!Object.hasOwn(t.nav, route)) route = 'home';
  root.dataset.route = route;
  if (savedState?.category) category = savedState.category;
  document.title = route === 'home' ? t.title : t.nav[route] + ' · Vantera';
  angle = savedState?.angle || (route === 'build' && category === 'cabin' ? 'cabin' : 'front');
  if (route === 'home' && angle === 'cabin') angle = 'front';
  for (const a of all('nav a,.tools a[href^="#"]'))
    a.hash === '#' + route ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  counter();
  langLinks();
  switch (route) {
    case 'home':
      main.innerHTML = hero() + overview();
      updateHero();
      gestures($('.hero'));
      break;
    case 'build':
      build();
      break;
    case 'garage':
      garage();
      break;
    case 'summary':
      summary();
      break;
    case 'design':
      design();
      break;
    case 'performance':
      performancePage();
      break;
    case 'range':
      range();
      break;
  }
  scrollTo({ top: savedState?.scroll || 0, behavior: 'instant' });
  pin();
}
let key = 0;
const positions = new Map();
const remember = () => positions.set(key, { scroll: scrollY, angle, category });
history.scrollRestoration = 'manual';
history.replaceState({ key }, '');
const refresh = () => {
  const next = () => {
    page(positions.get(key));
    main.focus({ preventScroll: true });
  };
  if (still.matches || !document.startViewTransition) return next();
  document.startViewTransition(next).ready.catch((e) => {
    if (e.name !== 'AbortError') throw e;
  });
};
function go(k) {
  menu.close();
  notice.close();
  viewer.close();
  if (k === route) {
    window.scrollTo(0, 0);
    return;
  }
  remember();
  key = performance.now();
  history.pushState({ key }, '', '#' + k);
  refresh();
}
addEventListener('popstate', (e) => {
  remember();
  key = e.state?.key ?? performance.now();
  menu.close();
  notice.close();
  viewer.close();
  spec = decode(new URLSearchParams(location.search).get('spec')) || defaults();
  refresh();
});
document.addEventListener('keydown', (e) => {
  if (
    e.defaultPrevented ||
    menu.open ||
    notice.open ||
    $('.lang').open ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey
  )
    return;
  if (
    viewer.open ||
    (route === 'home' && scrollY < innerHeight * 0.63) ||
    (route === 'build' && e.target.closest('.studio-car'))
  ) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      turn(e.key === 'ArrowRight' ? dir : -dir);
    }
  }
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (
    a &&
    !e.defaultPrevented &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.altKey &&
    !e.shiftKey &&
    a.id !== 'skip'
  ) {
    e.preventDefault();
    go(a.hash.slice(1));
    return;
  }
  const btn = e.target.closest('button');
  if (!btn) return;
  const d = btn.dataset;
  if (d.paint) {
    spec = change(spec, 'paint', d.paint);
    langLinks();
    updateHero();
    return;
  }
  switch (d.do) {
    case 'next':
      turn(1);
      return;
    case 'prev':
      turn(-1);
      return;
    case 'menu':
      menu.showModal();
      return;
    case 'close':
      btn.closest('dialog').close();
      return;
    case 'expand':
      expand();
      return;
    case 'about':
      pop(t.about, `<p>${t.projectInfo}</p><p>${t.privacy}</p>`);
      return;
    case 'top':
      scrollTo({ top: 0, behavior: still.matches ? 'instant' : 'smooth' });
      $('.logo').focus({ preventScroll: true });
      return;
    case 'confirm':
      notice.close();
      confirmAction?.();
      return;
    default:
      actions(btn);
  }
});
function pin() {
  head.classList.toggle('solid', scrollY > 45);
}
addEventListener('scroll', pin, { passive: true });

function facts(s = spec) {
  return `<dl class="facts">${factKeys.map((k) => `<div><dt>${t.specs[k]}</dt><dd><bdi>${fact(k, s)}</bdi></dd></div>`).join('')}</dl>`;
}
function overview() {
  return `<section class="band">${facts()}${link('performance', t.compare + ico('arrow'), 'line')}</section>
 <div class="rail portals">
 ${['design', 'range'].map((key, i) => link(key, photo(i ? 'coast' : 'light') + `<div>${label(t.nav[key])}<h2>${i ? t.rangeLink : t.heroLead}</h2><span class="disk">${ico('arrow')}</span></div>`, 'portal')).join('')}
 </div>
 <div class="invitation rail">${label(t.buildLabel)}<h2>${t.buildTitle}</h2>${cta('build', t.configure)}</div>`;
}

function linePrice(k, id, surcharge = false) {
  const n = prices[k][id];
  return n
    ? `<span>${surcharge && k !== 'trim' ? '+ ' : ''}${cost(n)}</span>`
    : `<span>${t.included}</span>`;
}
function build() {
  main.innerHTML = `<div class="studio">
 <section class="studio-car" aria-label="${t.angles}">
 <div class="stage">${renderBox('studio-shot')}</div>
 <div class="stage-bar split">${button('expand', ico('expand') + t.show, 'line')}${button('inside', '', 'line')}</div>
 <div class="stage-control">${disk('prev', t.previous, 'back')}<span aria-live="polite"></span>${disk('next', t.next, 'arrow')}</div>
 </section>
 <div class="order">
 <div class="order-top split"><h1 dir="ltr"></h1>${button('reset', ico('reset') + t.reset, 'line')}</div>
 <div class="tabs" role="group" aria-label="${t.buildLabel}">${categories.map((k, i) => `<button data-tab="${k}"><small>${num(i)}</small>${t[k]}</button>`).join('')}</div>
 <div class="pick"></div>
 <div class="order-end split"><div>${label(t.total)}<div class="amount" aria-live="polite"></div></div>${cta('summary', t.buildSummary)}</div>
 </div></div>`;
  gestures($('.studio-car'));
  updateBuild(true);
}
function updateStage() {
  const board = $('.studio-car');
  if (!board) return;
  board.classList.toggle('inside', angle === 'cabin');
  picture($('.studio-shot'), angle);
  $('.stage-control span').textContent = t.viewNames[angle];
  $('[data-do=inside]').innerHTML =
    angle === 'cabin' ? ico('back') + t.exterior : ico('chair') + t.interior;
}
function updateBuild(resetPanel) {
  const k = category;
  $('.order h1').textContent = model();
  $('.amount').innerHTML = cost(total(spec));
  for (const b of all('[data-tab]')) b.setAttribute('aria-pressed', b.dataset.tab === k);
  const pick = $('.pick');
  if (resetPanel) {
    pick.innerHTML = `<div class="choices" role="group" aria-label="${t[k]}">${Object.keys(prices[k])
      .map((id) => {
        const desc =
          k === 'extras'
            ? t.optionInfo[id]
            : k === 'trim'
              ? t[id] +
                ' · ' +
                fact('power', { ...spec, trim: id }) +
                ' · ' +
                fact('distance', { ...spec, trim: id })
              : '';
        return `<button data-id="${id}">${['paint', 'wheel', 'cabin'].includes(k) ? `<i class="swatch ${id}"></i>` : ''}<span class="option"><strong>${words[k][id]}</strong>${desc ? `<span>${desc}</span>` : ''}</span>${linePrice(k, id, true)}<i class="check">${ico('check')}</i></button>`;
      })
      .join('')}</div>
 <div class="option-bottom">${k === 'wheel' ? `<p>${t.lessRange}</p>` : ''}${k === 'trim' ? link('performance', t.compare + ico('out'), 'line') : k === 'wheel' ? link('range', t.rangeLink + ico('out'), 'line') : k === 'cabin' ? link('design', t.materials + ico('out'), 'line') : ''}</div>`;
  }
  for (const b of all('[data-id]', pick))
    b.setAttribute(
      'aria-pressed',
      k === 'extras' ? spec.extras.includes(b.dataset.id) : spec[k] === b.dataset.id,
    );
  updateStage();
  langLinks();
}
function rows(s) {
  return categories
    .map((k) => {
      const ids = k === 'extras' ? s.extras : [s[k]];
      if (!ids.length) return '';
      return `<div class="item"><dt>${t[k]}</dt><dd>${ids.map((id) => `<div class="split"><span>${words[k][id]}</span>${linePrice(k, id)}</div>`).join('')}</dd></div>`;
    })
    .join('');
}
function summary() {
  main.innerHTML = `<article class="summary rail">
 <div class="summary-head split"><div>${label(t.nav.summary)}<h1 dir="ltr">${model()}</h1></div><bdi class="code">${encode(spec)}</bdi></div>
 <div class="receipt">
 <div class="summary-media">
 <div class="hero-print">${renderBox('summary-shot')}${disk('expand', t.show, 'expand')}</div>
 ${facts()}<img class="upholstery" src="media/${spec.cabin}.webp" alt="${t.alt.cabin}">
 </div>
 <div class="bill"><dl>${rows(spec)}</dl>
 <div class="split bill-total"><h2>${t.total}</h2><span class="amount">${cost(total(spec))}</span></div>
 <p class="note">${t.notice}</p>
 <div class="save-area"></div>
 <div class="share">
 ${link('build', ico('back') + t.edit, 'line')}${button('share', ico('share') + t.share, 'line')}
 ${button('download', ico('download') + t.download, 'line')}${button('print', ico('print') + t.print, 'line')}
 </div><p class="note temporary"></p>
 </div>
 </div></article>`;
  picture($('.summary-shot'), 'front');
  saveArea();
}
function saveArea() {
  const exists = saved.includes(encode(spec));
  $('.save-area').innerHTML =
    `${exists ? `<span class="line">${ico('check')}${t.saved}</span>` : button('save', ico('save') + t.save, 'btn')}${cta('garage', t.viewGarage, exists ? '' : 'ghost')}`;
  $('.temporary').textContent = temporary ? t.temporary : '';
}
function keep(list) {
  saved = list;
  try {
    localStorage.setItem(storeKey, JSON.stringify(list));
  } catch {
    temporary = true;
  }
  counter();
}
function save() {
  if (saved.length >= 3) {
    pop(t.nav.garage, `<p>${t.full}</p><div class="commands">${cta('garage', t.viewGarage)}</div>`);
    return;
  }
  const code = encode(spec);
  if (!saved.includes(code)) keep([...saved, code]);
  saveArea();
  $('.save-area a').focus({ preventScroll: true });
}
function garage() {
  const low = Math.min(...saved.map((c) => total(decode(c))));
  main.innerHTML = `<div class="rail garage">
 <div class="split garage-top"><h1>${t.garageTitle} <small>${saved.length} / 3</small></h1>${saved.length ? button('new', ico('plus') + t.newBuild, 'btn') : ''}</div>
 <p class="lead">${t.garageIntro}</p>${temporary ? `<p class="note">${t.temporary}</p>` : ''}
 ${
   !saved.length
     ? `<div class="empty"><div>${label(t.emptyTitle)}<h2>${t.emptyText}</h2>${cta('build', t.nav.build)}</div>${renderBox('empty-car')}</div>`
     : `<div class="saved-list">${saved
         .map((code, i) => {
           const s = decode(code),
             diff = total(s) - low;
           return `<article class="saved-car" data-code="${code}">
 ${renderBox('saved-shot')}
 <div class="saved-info"><bdi class="code">${code}</bdi><h2><bdi>${model(s)}</bdi></h2>
 <div class="amount">${cost(total(s))}</div>
 ${saved.length > 1 ? `<p class="note">${diff ? t.difference + ' + ' + cost(diff) : t.lowest}</p>` : ''}
 <div class="saved-actions split">${button('load', t.openBuild + ico('arrow'), 'line')}${button('remove', t.remove, 'line')}</div>
 <dl>${factKeys.map((k) => `<div><dt>${t.specs[k]}</dt><dd><bdi>${fact(k, s)}</bdi></dd></div>`).join('')}
 ${categories
   .slice(1)
   .map(
     (k) =>
       `<div><dt>${t[k]}</dt><dd>${k === 'extras' ? s.extras.map((id) => words[k][id]).join(' · ') || t.none : words[k][s[k]]}</dd></div>`,
   )
   .join('')}</dl></div></article>`;
         })
         .join('')}</div>`
 }
 </div>`;
  if (!saved.length) picture($('.empty-car'), 'profile');
  all('.saved-car').forEach((el) => picture($('.render', el), 'front', decode(el.dataset.code)));
}
addEventListener('storage', (e) => {
  if (e.key !== storeKey && e.key !== null) return;
  saved = parseGarage(e.newValue);
  counter();
  if (route === 'summary') saveArea();
  else if (route === 'garage') garage();
});
async function share(btn) {
  const href = location.href;
  try {
    await navigator.clipboard.writeText(href);
    btn.innerHTML = ico('check') + t.copied;
    setTimeout(() => {
      btn.innerHTML = ico('share') + t.share;
    }, 2200);
  } catch {
    pop(t.share, `<p>${t.manual}</p><input readonly aria-label="${t.share}">`);
    const el = $('input', notice);
    el.value = href;
    el.focus();
    el.select();
  }
}
async function download(btn, s) {
  btn.disabled = true;
  btn.textContent = t.preparing;
  try {
    const [{ makeCard }, { paint }] = await Promise.all([import('./card.js'), import('./finish.js')]);
    const canvas = document.createElement('canvas'),
      cabin = new Image();
    cabin.src = 'media/' + s.cabin + '.webp';
    await Promise.all([cabin.decode(), paint(canvas, 'front', s.paint, s.wheel)]);
    const blob = await makeCard({
      canvas,
      cabin,
      lang,
      model: model(s),
      total: eur(total(s)),
      serial: encode(s),
      facts: factKeys.map((k) => [t.specs[k], fact(k, s)]),
      lines: ['paint', 'wheel', 'cabin', 'extras'].map((k) => [
        t[k],
        k === 'extras' ? s.extras.map((id) => t.optionNames[id]).join(' · ') || t.none : words[k][s[k]],
      ]),
      note: t.notice,
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Vantera-Sola-' + encode(s) + '.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  } catch {
    pop(t.download, `<p>${t.error}</p>`);
  } finally {
    btn.disabled = false;
    btn.innerHTML = ico('download') + t.download;
  }
}
function ask(prompt, action, callback) {
  pop(
    prompt,
    `<div class="commands">${button('close', t.cancel, 'btn ghost')}${button('confirm', action, 'btn')}</div>`,
    callback,
  );
}
function actions(btn) {
  const { tab, id, do: op, trim, spot, material } = btn.dataset;
  const code = btn.closest('[data-code]')?.dataset.code;
  if (tab) {
    category = tab;
    angle =
      tab === 'cabin' ? 'cabin' : tab === 'wheel' ? 'profile' : angle === 'cabin' ? 'front' : angle;
    updateBuild(true);
    return;
  }
  if (id) {
    spec = change(spec, category, id);
    if (category === 'cabin') angle = 'cabin';
    if ((category === 'wheel' || category === 'paint') && angle === 'cabin') angle = 'front';
    updateBuild(false);
    return;
  }
  if (trim) {
    spec = change(spec, 'trim', trim);
    category = 'paint';
    langLinks();
    go('build');
    return;
  }
  if (material) {
    spec = change(spec, 'cabin', material);
    langLinks();
    insideDesign();
    return;
  }
  if (spot !== undefined) {
    selectSpot(+spot);
    return;
  }
  switch (op) {
    case 'inside':
      angle = angle === 'cabin' ? 'front' : 'cabin';
      updateStage();
      break;
    case 'reset':
      ask(t.resetPrompt, t.confirm, () => {
        spec = defaults();
        category = 'trim';
        angle = 'front';
        updateBuild(true);
      });
      break;
    case 'save':
      save();
      break;
    case 'share':
      share(btn);
      break;
    case 'download':
      download(btn, spec);
      break;
    case 'print':
      window.print();
      break;
    case 'load':
      spec = decode(code);
      category = 'trim';
      go('summary');
      break;
    case 'new':
      spec = defaults();
      category = 'trim';
      go('build');
      break;
    case 'remove':
      ask(t.removeTitle, t.remove, () => {
        keep(saved.filter((c) => c !== code));
        garage();
        ($('.saved-actions button') || $('.empty a')).focus({ preventScroll: true });
      });
      break;
  }
}

function heading(tag, title, copy) {
  return `<header class="rail story-head"><div>${label(tag)}<h1>${title}</h1></div><p class="lead">${copy}</p></header>`;
}
function design() {
  main.innerHTML =
    heading(t.designLabel, t.heroLead, t.designIntro) +
    `
 <section class="light-story">
 ${photo('light', true)}
 <div class="rail"><div>${label('01 / ' + t.exterior)}<h2>${t.closeUp}</h2><p class="lead">${t.lightText}</p></div></div>
 </section>
 <section class="cabin-story rail">
 <div class="cabin-head"><div>${label('02 / ' + t.interior)}<h2>${t.cabinHeading}</h2></div><p class="lead">${t.cabinText}</p></div>
 <div class="materials"><div class="detail">${renderBox('cabin-shot')}
 ${t.hotspots.map(([name], i) => `<button data-spot="${i}" aria-label="${name}" aria-controls="spot-info">${ico('plus')}</button>`).join('')}</div>
 <div class="material-options">
 <div role="group" aria-label="${t.cabin}">${Object.keys(prices.cabin)
   .map(
     (id) =>
       `<button data-material="${id}"><i class="swatch ${id}"></i>${t.cabins[id]}${ico('check')}</button>`,
   )
   .join('')}</div>
 <div id="spot-info" aria-live="polite"></div></div></div>
 <div class="end-links split">${link('performance', t.compare + ico('arrow'), 'line')}${cta('build', t.configure)}</div>
 </section>`;
  insideDesign();
  selectSpot(0);
}
function selectSpot(i) {
  all('[data-spot]').forEach((el, j) => el.setAttribute('aria-pressed', j === i));
  const [title, copy] = t.hotspots[i];
  $('#spot-info').innerHTML = `${label(t.materials + ' / ' + num(i))}<h3>${title}</h3><p>${copy}</p>`;
}
function insideDesign() {
  for (const b of all('[data-material]'))
    b.setAttribute('aria-pressed', b.dataset.material === spec.cabin);
  picture($('.cabin-shot'), 'cabin');
}
function performancePage() {
  const variants = trims.map((trim) => ({ ...spec, trim }));
  main.innerHTML =
    heading(t.performanceTag, t.performanceTitle, t.performanceLead) +
    `
 <div class="coast">${photo('coast', true)}</div>
 <section class="rail compare">
 <div class="models">${variants.map((s) => `<div>${label(t[s.trim])}<h2 dir="ltr">${model(s)}</h2><p class="lead">${t[s.trim + 'Desc']}</p><button class="btn" data-trim="${s.trim}">${t.configureModel} <bdi>${s.trim.toUpperCase()}</bdi> ${ico('arrow')}</button></div>`).join('')}</div>
 <table><caption>${t.selectedWheel} <bdi>${t.wheels[spec.wheel]}</bdi></caption><thead><tr><th scope="col">${t.table}</th><th scope="col">Sola GT</th><th scope="col">Sola GTS</th></tr></thead>
 <tbody>${[...Object.keys(data(spec)), 'base'].map((k) => `<tr><th scope="row">${t.specs[k] || t.base}</th>${variants.map((s) => `<td>${k === 'base' ? cost(prices.trim[s.trim]) : `<bdi>${fact(k, s)}</bdi>`}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p class="note">${t.performanceNote}</p>
 <div class="end-links split">${link('design', ico('back') + t.nav.design, 'line')}${cta('range', t.rangeLink)}</div>
 </section>`;
}
function range() {
  main.innerHTML = `<section class="range-page"><div class="rail">
 <div class="range-head split"><div><h1>${t.rangeTitle}</h1><p>${t.rangeLead}</p></div>
 <div class="picked">${label(t.rangeInfo)}<bdi>${model()}</bdi> · <bdi>${t.wheels[spec.wheel]}</bdi></div></div>
 <div id="range-tool"></div>
 <div class="end-links split">${link('performance', ico('back') + t.backPerformance, 'line')}${cta('build', t.edit, 'light')}</div></div></section>`;
  const group = generation;
  import('./range/range.js').then(({ mountRange }) => {
    if (generation === group) cleanup = mountRange($('#range-tool'), lang, spec);
  });
}

shell();
page();
