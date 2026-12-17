import { setupVisit } from './visit/visit.js';
const locale = new URLSearchParams(location.search).get('lang');
const lang = ['ar', 'de'].includes(locale) ? locale : 'en';
const rtl = lang === 'ar';
document.documentElement.lang = lang;
document.documentElement.dir = rtl ? 'rtl' : 'ltr';
const t = (await import(`./${lang}.js`)).default;
const $ = (s, p = document) => p.querySelector(s);
const all = (s, p = document) => Array.from(p.querySelectorAll(s));
const body = $('#content'),
  header = $('#head'),
  navSheet = $('#nav-sheet'),
  photos = $('#photos'),
  compare = $('#compare'),
  privacy = $('#privacy');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const dir = rtl ? -1 : 1;
const nav = ['care', 'studio', 'first', 'faq'];
const ids = ['clean', 'align', 'brighten', 'repair'];
const minutes = { clean: [45, 60], align: [30, 45], brighten: [20, 30], repair: [30, 45] };
const langs = { en: 'English', de: 'Deutsch', ar: 'العربية' };
const gallery = ['reception', 'detail', 'consult', 'suite', 'hands'];
const titles = { ...t.nav, ...t.kinds, tooth: t.anatomy };
const portfolio =
  'https://amerkallajo.github.io/' + (rtl ? '' : 'portfolio/' + lang + '/') + 'case-studies/ovela/';
const shapes = {
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  up: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  pause: '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  play: '<path d="M8 5.3v13.4L19 12Z" stroke-linejoin="round" fill="currentColor"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 9h18M3 15h18"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  time: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  compare:
    '<rect x="3" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="7" height="16" rx="2"/>',
  turn: '<path d="M4 7c-5 5 1 11 8 11 13 0 14-13 0-13h-2m4-3-4 3 4 3"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 2 2 5-4"/>',
};
const icon = (name, cl = '') =>
  `<svg class="glyph ${cl}" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${shapes[name]}</svg>`;
const next = icon('arrow', 'ahead');
const back = icon('arrow', 'behind');
const external = icon('up', 'external');
const arc = `<svg aria-hidden="true" viewBox="0 0 220 30" class="arc" fill="none"><path pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-width="4" d="M5 6q99 32 207 -1"/></svg>`;
const link = (k, label = titles[k], cls = '') => `<a href="#${k}" class="${cls}">${label}</a>`;
const goto = (k, label = titles[k], cls = 'btn') => link(k, label + next, cls);
const plan = (service = '', cls = 'btn blue', label = t.plan) =>
  `<button class="${cls}" data-plan="${service}">${label}${external}</button>`;
const picture = (asset, priority = false, alt = t.alt[asset]) =>
  `<img class="photo photo-${asset}" src="media/${asset}.webp" alt="${alt}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const logo = `<a class="brand" dir="ltr" href="#home" aria-label="Ovela · ${t.nav.home}"><img width="46" height="46" src="media/mark.svg" alt=""><span>ovela</span></a>`;
const label = (v) => `<span class="label">${v}</span>`;
const rich = (v) => v.replace(/\*([^*]+)\*/g, '<em>$1</em>');
const dismiss = `<button class="circle" data-close aria-label="${t.close}">${icon('close')}</button>`;
const duration = (k) => `<bdi>${minutes[k].join('–')} ${t.duration}</bdi>`;
const two = (n) => String(n + 1).padStart(2, '0');
let route,
  openVisit,
  dispose = () => {};
function layout() {
  $('#skip').textContent = t.skip;
  header.innerHTML = `<div class="rail mainbar">${logo}
 <nav class="full-nav">
 <details class="drop care-drop"><summary>${t.nav.care}${icon('down')}</summary>
 <div>${ids.map((k) => link(k, picture(k, false, '') + titles[k])).join('')}${goto('care', t.all, 'all-care')}</div></details>
 ${nav
   .slice(1)
   .map((k) => link(k))
   .join('')}</nav>
 <div class="tools">
 <details class="drop lang"><summary aria-label="${t.language} · ${langs[lang]}">${icon('globe')}${lang.toUpperCase()}${icon('down')}</summary>
 <div>${Object.entries(langs)
   .map(
     ([k, v]) =>
       `<a href="?lang=${k}" data-lang="${k}" lang="${k}" ${k === lang ? 'aria-current="true"' : ''}>${v}${k === lang ? icon('check') : ''}</a>`,
   )
   .join('')}</div>
 </details>${plan()}<button class="hamburger" aria-label="${t.menu}" aria-haspopup="dialog">${icon('menu')}</button>
 </div></div>`;
  navSheet.setAttribute('aria-label', t.menu);
  navSheet.innerHTML = `<div class="rail"><div class="split-row">${logo}${dismiss}</div>
 <nav>${nav.map((k) => goto(k, t.nav[k], '')).join('')}</nav>
 <div class="mobile-services">${ids.map((k) => link(k, picture(k, false, '') + titles[k])).join('')}</div>${plan()}</div>`;
  $('.hamburger').onclick = () => navSheet.showModal();
  $('#end').innerHTML = `<div class="rail">
 <div class="foot-top"><div>${logo}<p>${t.location}</p></div>
 <nav>${nav.map((k) => link(k)).join('')}</nav>
 <div class="foot-tools">${plan()}<div>${Object.keys(langs)
   .map(
     (k) =>
       `<a href="?lang=${k}" data-lang="${k}" ${lang === k ? 'aria-current="true"' : ''}>${k.toUpperCase()}</a>`,
   )
   .join('')}</div></div></div>
 <div class="foot-note"><p>${t.education}</p><button data-privacy>${t.privacy}</button></div>
 <div class="foot-note"><span>${t.credit} <a href="${portfolio}">${t.author} ${external}</a></span><button data-top>${t.top}↑</button></div></div>`;
  privacy.setAttribute('aria-label', t.privacy);
  privacy.innerHTML = `<div class="split-row"><h2>${t.privacy}</h2>${dismiss}</div><p>${t.privacyText}</p>`;
  for (const d of all('#head details'))
    d.ontoggle = () => {
      if (d.open) for (const peer of all('#head details')) if (d !== peer) peer.open = false;
    };
}
function hero() {
  return `<section class="hero">
 <picture class="portrait"><source media="(max-width: 720px)" srcset="media/hero-phone.webp">${picture('hero', true)}</picture>
 <div class="rail hero-inner">
 <div class="hero-copy">
 <p class="eyebrow">${icon('pin')} ${t.location}</p>
 <h1>${t.hero[0]}<br>${t.hero[1]} <em>${t.hero[2]}${arc}</em></h1>
 <p class="deck">${t.intro}</p>
 <div class="actions">${goto('care', t.browse, 'btn blue')}${goto('first', t.nav.first, 'text-link')}</div></div>
 <button class="tour" data-photo="0"><span class="poster">${picture('reception', true, '')}<i>${icon('play')}</i></span>
 <span>${t.tour}</span>${external}</button>
 </div></section>`;
}
function page(saved) {
  dispose();
  dispose = () => {};
  const requested = location.hash.slice(1);
  route = Object.hasOwn(titles, requested) ? requested : 'home';
  document.documentElement.dataset.route = route;
  document.title = route === 'home' ? t.title : titles[route] + ' · Ovela';
  for (const a of all('[data-lang]'))
    a.href = '?lang=' + a.dataset.lang + (route === 'home' ? '' : '#' + route);
  for (const a of all('nav a'))
    a.hash === '#' + route ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  body.innerHTML = render();
  init(saved);
  window.scrollTo({ top: saved?.y || 0, behavior: 'instant' });
}
let entry = 0;
const historyMap = new Map();
history.scrollRestoration = 'manual';
history.replaceState({ key: entry }, '');
const remember = () =>
  historyMap.set(entry, {
    y: scrollY,
    open: all('[data-faq] details').findIndex((e) => e.open),
    search: $('#find')?.value,
    filter: $('[data-filter][aria-pressed=true]')?.dataset.filter,
    layer: $('[data-layer][aria-pressed=true]')?.dataset.layer,
  });
function change() {
  all('dialog[open]').forEach((d) => d.close());
  const visit = () => {
    page(historyMap.get(entry));
    body.focus({ preventScroll: true });
  };
  if (reduce.matches || !document.startViewTransition) return visit();
  document.startViewTransition(visit).ready.catch((e) => {
    if (e.name !== 'AbortError') throw e;
  });
}
addEventListener('popstate', (e) => {
  remember();
  entry = e.state?.key ?? performance.now();
  change();
});
const goTop = () => window.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
function clicks(e) {
  const b = e.target.closest('button,a');
  for (const d of all('header details[open]'))
    if (!d.contains(e.target) || b?.matches('a')) d.open = false;
  if (!b || b.closest('#ov-visit')) return;
  if (b.hasAttribute('data-close')) return b.closest('dialog').close();
  if (navSheet.open && b.closest('#nav-sheet')) navSheet.close();
  if (compare.open && b.matches('a')) compare.close();
  if (b.matches('[data-top]')) goTop();
  if (b.matches('[data-plan]'))
    return openVisit(b.dataset.plan || (ids.includes(route) ? route : undefined));
  if (b.matches('[data-photo]'))
    return galleryView(Number(b.dataset.photo), b.matches('.tour,.walls .btn'));
  if (b.matches('[data-privacy]')) privacy.showModal();
  if (b.matches('[data-compare]')) return comparison();
  if (b.matches('#skip')) {
    e.preventDefault();
    return body.focus();
  }
  if (!b.matches('a[href^="#"]') || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
  e.preventDefault();
  if (b.hash === '#' + route) {
    goTop();
    return;
  }
  remember();
  entry = performance.now();
  history.pushState({ key: entry }, '', b.hash);
  change();
}
document.addEventListener('click', clicks);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape')
    for (const d of all('#head details[open]')) {
      d.open = false;
      $('summary', d).focus();
    }
});
document.addEventListener('focusin', (e) => {
  for (const d of all('#head details[open]')) if (!d.contains(e.target)) d.open = false;
});
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 20), { passive: true });

// Pages use stable fragment names in all three languages.
const photoButton = (asset, main = false) =>
  `<button class="visual" data-photo="${gallery.indexOf(asset)}" aria-label="${t.tour} · ${t.alt[asset]}">${picture(asset, main)}<span class="circle">${icon('play')}</span></button>`;
const compareButton = `<button class="btn outline compare-button" data-compare>${icon('compare')}${t.compare}</button>`;
const showTime = (k) => `<span class="time">${icon('time')}${duration(k)}</span>`;
const intro = (
  k,
  title,
  summary,
  links = '',
) => `<section class="rail intro ${route === 'care' ? 'care-title' : ''}" data-rise>
 ${label(k)}<h1>${rich(title)}</h1>${summary ? `<p class="deck">${summary}</p>` : ''}${links}</section>`;
function card(k, short = false) {
  return link(
    k,
    `<div class="tile">${picture(k, route === 'care')}<span class="circle">${external}</span></div>
 <h3>${t.kinds[k]}</h3><p>${short ? t.treatments[k].summary : t.treatments[k].goal}</p>`,
    'service',
  );
}
function services(inner = false) {
  return `<section class="rail services pad ${inner ? 'collection' : ''}">
 ${inner ? '' : `<div class="split-row" data-rise><div>${label(t.lead)}<h2>${rich(t.careTitle)}</h2></div>${compareButton}</div>`}
 <div class="service-grid" data-rise>${ids.map((k) => card(k, inner)).join('')}</div>
 </section>`;
}
const lineGroup = (arr, cls = '') =>
  `<ol class="linegroup ${cls}">${arr.map(([name, copy], i) => `<li data-rise><span class="index" aria-hidden="true">${two(i)}</span><div><h3>${name}</h3><p>${copy}</p></div></li>`).join('')}</ol>`;
function focusArea(photo, tag, title, desc, buttons, reverse = false) {
  return `<section data-rise class="rail feature pad ${reverse ? 'swap' : ''}">
 ${photoButton(photo, route === 'first' || route === 'studio')}
 <div class="long">${label(tag)}<h2>${rich(title)}</h2><p class="deck">${desc}</p><div class="actions">${buttons}</div></div></section>`;
}
function studioFeature() {
  return focusArea(
    'consult',
    t.studioLabel,
    t.studioTitle,
    t.studioIntro,
    goto('studio', t.view, 'btn outline'),
  );
}
function prep(service) {
  return `<section class="prep" data-rise><div class="rail">
 <div>${label(t.brief)}<h2>${rich(t.briefTitle)}</h2><p class="deck">${t.briefText}</p></div>
 ${plan(service, 'btn frost', service ? t.visitFor : t.plan)}
 </div></section>`;
}
const faqRows = (mode = 'faq') => {
  const shown =
    {
      home: [0, 1, 3, 6],
      first: [2, 0, 1, 6],
      clean: [3, 0, 2],
      brighten: [4, 3, 6],
      align: [5, 6, 2],
      repair: [8, 6, 1],
    }[mode] || t.faq.map((_, i) => i);
  return `<div data-faq>${shown.map((i) => `<details name="question" data-q="${i}"><summary>${t.faq[i][0]} ${icon('plus')}</summary><p>${t.faq[i][1]}</p></details>`).join('')}</div>`;
};
function questions(key) {
  return `<section class="rail faqs pad" data-rise><div><h2>${rich(t.faqTitle)}</h2>${goto('faq', t.faqAll, 'text-link')}</div>${faqRows(key)}</section>`;
}
function faqPage() {
  return (
    intro(t.questions, t.faqTitle, t.faqIntro) +
    `<section class="rail answers">
 <div class="search-bar">${icon('search')}<input id="find" type="search" maxlength="70" autocomplete="off" placeholder="${t.search}" aria-label="${t.search}"><button data-clear hidden aria-label="${t.clear}">${icon('close')}</button></div>
 <div class="filters">${[t.faqAll, ...t.categories].map((v, i) => `<button data-filter="${i}" aria-pressed="${!i}">${v}</button>`).join('')}</div>
 <div class="empty" hidden><p>${t.empty}</p><button class="text-link" data-reset>${t.faqAll}${next}</button></div>
 <span class="sr-only" role="status"></span>${faqRows()}</section>` +
    prep()
  );
}
function studio() {
  return (
    intro(t.studioLabel, t.studioTitle, t.studioIntro) +
    `<section class="rail walls" data-rise>${photoButton('reception', true)}${photoButton('detail', true)}
 <button class="btn frost" data-photo="0">${icon('play')}${t.tour}</button></section>
 <section class="rail values pad"><div data-rise>${label(t.gallery)}<h2>${rich(t.comfort)}</h2></div>${lineGroup(t.studioValues)}</section>` +
    focusArea(
      'suite',
      t.firstLabel,
      t.firstTitle,
      t.firstIntro,
      goto('first', t.firstCTA, 'btn blue'),
      true,
    ) +
    prep()
  );
}
function first() {
  return (
    `<section class="rail first-head feature swap pad" data-rise>
 ${photoButton('consult', true)}<div class="long">${label(t.firstLabel)}<h1>${rich(t.firstTitle)}</h1>
 <p class="deck">${t.firstIntro}</p>${plan()}</div></section>
 <section class="soft"><div class="rail pad values"><div data-rise>${label(t.guide)}<h2>${rich(t.steps)}</h2></div>${lineGroup(t.firstSteps)}</div></section>` +
    focusArea('detail', t.studioLabel, t.comfort, t.comfortText, goto('studio', t.view, 'text-link')) +
    questions('first') +
    prep()
  );
}
function treatmentPage(key) {
  const item = t.treatments[key];
  return (
    `<section class="service-lead tone-${key}">
 <div class="rail"><div class="long" data-rise>
 ${link('care', back + t.all, 'text-link')}<h1>${t.kinds[key]}</h1>
 <p class="deck">${item.detail}</p><div class="actions">${plan(key)}${showTime(key)}</div></div>
 <div class="object">${picture(key, true)}</div></div></section>
 <section class="rail pad values"><div data-rise>${label(t.firstStep)}<h2>${rich(t.steps)}</h2>
 <div class="schedule">${item.type}<span>${t.time} ${duration(key)}</span></div>${compareButton}</div>${lineGroup(item.steps)}</section>
 <section class="prompt soft"><div class="rail" data-rise>
 <div>${label(t.ask)}<h2>${item.ask}</h2>${plan(key, 'btn blue', t.visitFor)}</div>${photoButton(key === 'align' ? 'hands' : key === 'clean' ? 'suite' : key === 'repair' ? 'consult' : 'detail')}</div></section>` +
    questions(key) +
    `<section class="rail others"><h2>${t.more}</h2><div class="service-grid" data-rise>${ids
      .filter((k) => k !== key)
      .map((k) => card(k))
      .join('')}</div></section>`
  );
}
function anatomy() {
  const heading = route === 'tooth' ? 'h1' : 'h2';
  return `<section class="anatomy soft"><div class="rail pad">
 <div class="model-text" data-rise>${label(t.anatomy)}<${heading}>${rich(t.toothTitle)}</${heading}><p>${t.anatomyCaption}</p></div>
 <div class="lab" data-rise>
  <div id="model" role="img" aria-label="${t.illustration}"></div>
  <div class="rotate"><button class="circle" data-rotate="-30" aria-label="${t.rotate[0]}">${back}</button><span>${icon('turn')} ${t.drag}</span><button class="circle" data-rotate="30" aria-label="${t.rotate[1]}">${next}</button></div>
 </div>
 <div class="layers" data-rise>${t.layers.map(([name, desc], i) => `<div><button data-layer="${i}" aria-expanded="${!i}" aria-pressed="${!i}" aria-controls="layer-${i}"><i></i>${name}${icon('plus')}</button><p id="layer-${i}" ${i ? 'hidden' : ''}>${desc}</p></div>`).join('')}</div>
 </div></section>`;
}
function render() {
  switch (route) {
    case 'tooth':
      return anatomy();
    case 'home':
      return hero() + services() + anatomy() + studioFeature() + questions('home') + prep();
    case 'care':
      return (
        intro(t.lead, t.careTitle, t.careLead, compareButton) +
        services(true) +
        anatomy() +
        questions('home') +
        prep()
      );
    case 'studio':
      return studio();
    case 'first':
      return first();
    case 'faq':
      return faqPage();
    default:
      return treatmentPage(route);
  }
}

function galleryView(i, automatic) {
  const arrows = `<button class="circle previous" aria-label="${t.back}">${back}</button><button class="circle forward" aria-label="${t.next}">${next}</button>`;
  photos.setAttribute('aria-label', t.gallery);
  photos.innerHTML = `<div class="slide"></div><div class="photo-body">
 <div class="split-row">${label(t.gallery)}${dismiss}</div>
 <div class="narration" aria-live="polite"></div>
 <div class="shelf">${gallery.map((k, j) => `<button data-slide="${j}" aria-label="${t.galleryCaptions[j][0]}">${picture(k, false, '')}</button>`).join('')}</div>
 <div class="controls"><div class="page-no" dir="ltr"></div><button class="circle play"></button>${arrows}</div>
 </div>`;
  let timer;
  const toggle = $('.play', photos);
  const play = (enabled) => {
    clearTimeout(timer);
    toggle.setAttribute('aria-label', enabled ? t.pause : t.play);
    toggle.innerHTML = icon(enabled ? 'pause' : 'play');
    toggle.dataset.playing = String(enabled);
    $('.narration', photos).setAttribute('aria-live', enabled ? 'off' : 'polite');
    if (enabled)
      timer = setTimeout(() => {
        if (!photos.open || document.hidden) {
          play(false);
          return;
        }
        changeTo(i + 1, true);
      }, 5500);
  };
  photos.onclose = () => clearTimeout(timer);
  toggle.onclick = () => play(toggle.dataset.playing !== 'true');
  const changeTo = (n, auto = false) => {
    i = (n + gallery.length) % gallery.length;
    play(auto);
    $('.slide', photos).innerHTML = picture(gallery[i], true);
    $('.narration', photos).innerHTML =
      `<h2>${t.galleryCaptions[i][0]}</h2><p>${t.galleryCaptions[i][1]}</p>`;
    $('.page-no', photos).textContent = two(i) + ' / ' + two(gallery.length - 1);
    all('[data-slide]', photos).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.slide === i));
  };
  $('.previous', photos).onclick = () => changeTo(i - 1);
  $('.forward', photos).onclick = () => changeTo(i + 1);
  all('[data-slide]', photos).forEach((b) => (b.onclick = () => changeTo(+b.dataset.slide)));
  photos.onkeydown = (e) => {
    if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      changeTo(i + (e.key === 'ArrowRight' ? 1 : -1) * dir);
    }
  };
  let x, y;
  photos.ontouchstart = (e) => {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  };
  photos.ontouchend = (e) => {
    const dx = x - e.changedTouches[0].clientX;
    if (Math.abs(dx) > Math.max(45, Math.abs(y - e.changedTouches[0].clientY)))
      changeTo(i + dir * Math.sign(dx));
  };
  changeTo(i, automatic && !reduce.matches);
  photos.showModal();
}
function comparison() {
  const choices = [ids.includes(route) ? route : 'clean', route === 'align' ? 'brighten' : 'align'];
  compare.setAttribute('aria-label', t.compare);
  compare.innerHTML = `<div class="split-row"><h2>${rich(t.compareTitle)}</h2>${dismiss}</div>
 <div class="options">${choices.map((_, i) => `<label>${t.compareLabel[i]}<select>${ids.map((k) => `<option value="${k}">${t.kinds[k]}</option>`).join('')}</select></label>`).join('')}</div>
 <div id="results" aria-live="polite"></div><p class="hint">${t.compareHint}</p>`;
  const selects = all('select', compare);
  const sync = () => {
    selects.forEach((s, i) => (s.value = choices[i]));
    $('#results').innerHTML = choices
      .map(
        (k) => `<article>
  ${picture(k, false, '')}<div>${showTime(k)}<h3>${t.treatments[k].type}</h3>
  <p>${t.treatments[k].summary}</p></div>
  ${goto(k, t.kinds[k], 'text-link')}</article>`,
      )
      .join('');
  };
  selects.forEach(
    (s, i) =>
      (s.onchange = () => {
        if (s.value === choices[1 - i]) choices[1 - i] = choices[i];
        choices[i] = s.value;
        sync();
      }),
  );
  sync();
  compare.showModal();
}
function setupFAQ(saved) {
  const normalize = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f\u064b-\u065f]/g, '')
      .trim();
  const input = $('#find');
  let filter = Number(saved?.filter || 0);
  input.value = saved?.search || '';
  const apply = () => {
    const text = normalize(input.value);
    const rows = all('[data-q]');
    let count = 0;
    for (const row of rows) {
      const [q, a, category] = t.faq[row.dataset.q];
      row.hidden = (filter !== 0 && category !== filter - 1) || !normalize(q + ' ' + a).includes(text);
      if (row.hidden) row.open = false;
      else count++;
    }
    $('.empty').hidden = count > 0;
    $('.answers [role=status]').textContent = t.nav.faq + ' · ' + count;
    $('[data-clear]').hidden = !input.value;
    for (const b of all('[data-filter]')) b.setAttribute('aria-pressed', +b.dataset.filter === filter);
  };
  input.oninput = apply;
  for (const b of all('[data-filter]'))
    b.onclick = () => {
      filter = +b.dataset.filter;
      apply();
    };
  $('[data-clear]').onclick = () => {
    input.value = '';
    apply();
    input.focus();
  };
  $('[data-reset]').onclick = () => {
    filter = 0;
    $('[data-clear]').click();
  };
  apply();
}
function setupModel(saved) {
  const host = $('#model');
  if (!host) return () => {};
  let active = Number(saved?.layer || 0),
    instance,
    loading = false,
    dead = false;
  const load = async () => {
    if (loading) return;
    loading = true;
    const { mount } = await import('./tooth/model.js');
    if (dead) return;
    instance = mount(host);
    if (active) instance.select(active);
  };
  function choose(i) {
    active = i;
    all('[data-layer]').forEach((b, j) => {
      b.setAttribute('aria-pressed', i === j);
      b.setAttribute('aria-expanded', i === j);
      $('#layer-' + j).hidden = i !== j;
    });
    instance?.select(i);
  }
  for (const button of all('[data-layer]'))
    button.onclick = () => {
      load();
      choose(+button.dataset.layer);
    };
  for (const b of all('[data-rotate]'))
    b.onclick = async () => {
      await load();
      instance?.rotate(+b.dataset.rotate * dir);
    };
  choose(active);
  let observer;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      ([record]) => {
        if (record.isIntersecting) {
          load();
          observer.disconnect();
        }
      },
      { rootMargin: '650px' },
    );
    observer.observe(host);
  } else load();
  return () => {
    dead = true;
    observer?.disconnect();
    instance?.destroy();
  };
}
function init(saved) {
  if (route === 'faq') setupFAQ(saved);
  if (saved?.open >= 0) {
    const row = all('[data-faq] details')[saved.open];
    if (row) row.open = true;
  }
  const stop = setupModel(saved);
  let observer;
  if (!reduce.matches && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const el of entries)
          if (el.isIntersecting) {
            el.target.classList.add('in');
            observer.unobserve(el.target);
          }
      },
      { rootMargin: '0px 0px 3% 0px' },
    );
    all('[data-rise]').forEach((el) => observer.observe(el));
  }
  let size;
  if (route === 'tooth' && parent !== window && 'ResizeObserver' in window) {
    const measured = $('.anatomy .rail');
    size = new ResizeObserver(() =>
      parent.postMessage(
        { type: 'ovela:height', height: Math.ceil(measured.getBoundingClientRect().height) },
        location.origin,
      ),
    );
    size.observe(measured);
  }
  dispose = () => {
    size?.disconnect();
    observer?.disconnect();
    stop();
  };
}
layout();
page();
openVisit = setupVisit({ lang, names: t.kinds });
