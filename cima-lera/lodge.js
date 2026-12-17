import { setupPlanner } from './planner.js';
import { valley, initValley } from './valley.js';
import { rooms } from './stay.mjs';
import { en } from './copy.js';
import { icon } from './icons.js';
import { setupSound } from './air.js';

const param = new URL(location.href).searchParams.get('lang');
const lang = ['en', 'de', 'ar'].includes(param) ? param : 'en';
const t = lang === 'en' ? en : (await import(`./${lang}.js`))[lang];
const rtl = lang === 'ar';
document.documentElement.lang = lang;
document.documentElement.dir = rtl ? 'rtl' : 'ltr';
const $ = (s, p = document) => p.querySelector(s);
const all = (s, p = document) => [...p.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const frame = $('#content'),
  mast = $('#mast'),
  foot = $('#foot'),
  menu = $('#directory'),
  album = $('#album');
const routeKeys = Object.keys(t.nav);
const roomsKeys = ['pine', 'ridge', 'loft'];
const paths = {
  home: 'dawn',
  suites: 'loft',
  spa: 'pool',
  dining: 'table',
  valley: 'forest',
  arrival: 'lodge',
  pine: 'pine',
  ridge: 'ridge',
  loft: 'loft',
};
const photos = Object.keys(t.captions);
const link = (route, label = t.nav[route], cls = '') =>
  `<a href="#${route}" class="${cls}">${label}</a>`;
const src = (name) => `media/${[...roomsKeys, 'lodge'].includes(name) ? '' : 'journal/'}${name}.webp`;
const pictureContent = (name, high = false, alt = t.captions[name]) =>
  `${name === 'dawn' || name === 'lodge' ? `<source media="(max-aspect-ratio:4/5)" srcset="${name === 'dawn' ? 'media/journal/dawn-phone.webp' : 'media/lodge-small.webp'}">` : ''}<img src="${src(name)}" ${high ? 'fetchpriority="high"' : 'loading="lazy"'} alt="${alt}">`;
const photo = (name, high, alt) =>
  `<picture data-photo="${name}">${pictureContent(name, high, alt)}</picture>`;
const num = (i) => String(i + 1).padStart(2, '0');
const crest = `<img class="crest" alt="" src="media/crest.svg" width="68" height="52">`;
const word = `<bdi class="word" dir="ltr">Cima <em>Lèra</em></bdi>`;
const xButton = `<button class="disc" data-dismiss aria-label="${t.close}">${icon('close')}</button>`;
const controls = (i, size) => `<div class="controls">
  <div class="count" dir="ltr"><span>${num(i)}</span><i style="--amount:${(100 * (i + 1)) / size}%"></i>${num(size - 1)}</div>
  ${t.arrows.map((a, j) => `<button class="disc" data-step="${j ? 1 : -1}" aria-label="${a}">${icon('arrow')}</button>`).join('')}</div>`;
const mosaic = `<svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z"/></svg>`;
const dial = `<svg class="sun" width="29" height="29" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M1 21h30M5 24h22M11 27h10M8 21a8 8 0 1 1 16 0M16 2v7M9 6l2 4m-9 0 5 4m-5 2 3 1M23 6l-2 4m9 0-5 4m5 2-3 1"/></svg>`;
const langs = { en: 'English', de: 'Deutsch', ar: 'العربية' };
const explore = `<button class="dive eyebrow" data-scroll>${t.scroll}<svg width="20" height="39" viewBox="0 0 20 39" fill="none" stroke="currentColor" aria-hidden="true"><path d="M10 1v36m-7-8 7 8 7-8"/></svg></button>`;
const caseURL = `https://amerkallajo.github.io/${rtl ? '' : 'portfolio/' + lang + '/'}case-studies/cima-lera/`;
const plan = (label = t.plan, attrs = '') =>
  `<button class="action" data-plan ${attrs}>${label} ${icon('arrow')}</button>`;
const go = (route, label, cls = 'line-link') => link(route, `${label} ${icon('arrow')}`, cls);
let route, openPlan;
const now = new Intl.DateTimeFormat('it-IT', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Rome',
});
function tick() {
  for (const el of all('[data-time]')) el.textContent = now.format(new Date());
}
function nav() {
  $('#skip').textContent = t.skip;
  mast.innerHTML = `<nav>
  <button class="opener" aria-label="${t.menu}" aria-haspopup="dialog"><i></i><span>${t.menu}</span></button>
  <div class="shortcuts">${['suites', 'dining', 'spa'].map((k) => link(k)).join('')}</div>
 </nav>
 <a href="#home" class="logo" aria-label="Cima Lèra">${crest}${word}</a>
 <div class="options">
  <button class="sound">${[8, 14, 21, 11, 17, 7].map((v, i) => `<i style="--h:${v}px;--d:-${i * 0.26}s"></i>`).join('')}</button>
  <details class="lang"><summary aria-label="${t.lang} · ${langs[lang]}">${lang.toUpperCase()} ${icon('down')}</summary>
   <div>${Object.entries(langs)
     .map(
       ([k, v]) =>
         `<a lang="${k}" href="?lang=${k}" data-lang="${k}" ${k === lang ? 'aria-current="true"' : ''}>${v} ${k === lang ? icon('check') : ''}</a>`,
     )
     .join('')}</div>
  </details>
  <button class="reserve" data-plan>${icon('calendar')}${t.plan}</button>
 </div>`;
  menu.setAttribute('aria-label', t.menu);
  album.setAttribute('aria-label', t.gallery);
  menu.innerHTML = `<div class="door"><div class="door-view"></div>
 <div class="door-list"><div class="spread">${word}${xButton}</div><nav>${routeKeys.map((k, i) => link(k, `<small>${num(i)}</small>${t.nav[k]}`)).join('')}</nav>
 <div class="spread"><button class="gallery-btn" data-gallery>${mosaic} ${t.gallery}</button>${plan()}</div></div></div>`;
  const door = $('.door-view');
  const swap = (k) => {
    if (door.dataset.view !== k) {
      door.dataset.view = k;
      door.innerHTML = photo(k, true);
    }
  };
  for (const a of all('a', menu))
    for (const e of ['mouseenter', 'focus']) a.addEventListener(e, () => swap(paths[a.hash.slice(1)]));
  $('.opener').onclick = () => {
    swap(paths[route]);
    menu.showModal();
  };
  const audio = $('.sound'),
    selector = $('.lang'),
    compact = matchMedia('(max-width:540px)'),
    tablet = matchMedia('(max-width:840px)');
  setupSound(audio, ...t.sound);
  const placeTools = () => {
    const left = $('nav', mast),
      right = $('.options');
    if (compact.matches) {
      $('.door-list .spread').insertBefore(audio, $('[data-dismiss]', menu));
      left.append(selector);
    } else {
      right.prepend(selector);
      if (tablet.matches) left.append(audio);
      else right.prepend(audio);
    }
  };
  for (const test of [compact, tablet]) test.addEventListener('change', placeTools);
  placeTools();
  foot.innerHTML = `<div class="closing"><a class="sign" href="#home">${crest}${word}</a>
 <nav>${routeKeys.map((k) => link(k)).join('')}</nav>
 <div>${plan()}<button class="gallery-btn" data-gallery>${mosaic} ${t.gallery}</button></div></div>
 <div class="byline"><span>${t.credit} <a href="${caseURL}">${t.author}</a></span><button data-top>${t.top} ${icon('arrow')}</button></div>`;
  tick();
  setInterval(tick, 20000);
}
function hero() {
  return `<section class="hero" data-gallery-view aria-label="Cima Lèra">
 <div class="scenes">${photo('dawn', true, '')}</div>
 <div class="seal"><span class="eyebrow">${t.tagline}</span>
 <h1>${word}</h1><span class="eyebrow">${t.region}</span></div>
 <div class="base"><div class="local">${dial}<span>${t.location}</span><time dir="ltr" data-time></time></div>${explore}${controls(0, 4)}</div>
 <span class="sr caption" aria-live="polite"></span></section>`;
}
function bindSlides(el, list, i, zoom = false) {
  const bg = $('.scenes', el);
  let seq = 0;
  function advance(step) {
    const job = ++seq;
    i = (i + step + list.length) % list.length;
    const name = list[i],
      count = $('.count', el);
    $('span', count).textContent = num(i);
    $('i', count).style.setProperty('--amount', ((i + 1) * 100) / list.length + '%');
    $('.caption', el).textContent = t.captions[name];
    const insert = document.createElement('picture');
    insert.dataset.photo = name;
    insert.innerHTML = zoom
      ? `<img src="${src(name)}" alt="${t.captions[name]}">`
      : pictureContent(name, true, '');
    const finish = () => {
      if (job !== seq || !el.isConnected) return;
      const last = bg.lastElementChild;
      bg.replaceChildren(...(last ? [last] : []), insert);
      if (last) {
        insert.classList.add(step > 0 ? 'enter' : 'return');
        setTimeout(() => last.remove(), 1200);
      }
    };
    $('img', insert).decode().then(finish, finish);
  }
  for (const b of all('[data-step]', el)) b.onclick = () => advance(+b.dataset.step);
  let x, y;
  el.ontouchstart = (e) => {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  };
  el.ontouchend = (e) => {
    const dx = x - e.changedTouches[0].clientX,
      dy = y - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6) advance(Math.sign(dx) * (rtl ? -1 : 1));
  };
  el.onkeydown = (e) => {
    if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      advance((e.key === 'ArrowRight' ? 1 : -1) * (rtl ? -1 : 1));
    }
  };
}
function gallery(name) {
  const i = Math.max(0, photos.indexOf(name));
  album.innerHTML = `<div class="spread">${word}${xButton}</div><div class="scenes"><picture><img src="${src(photos[i])}" alt="${t.captions[photos[i]]}"></picture></div>
 <div class="spread"><span class="caption" aria-live="polite">${t.captions[photos[i]]}</span>${controls(i, photos.length)}</div>`;
  album.showModal();
  bindSlides(album, photos, i, true);
}
album.onclose = () => album.replaceChildren();
// Keep selections scoped to the history entry. This lets a guest compare rooms
// and go back without persisting browsing history to disk.
const trail = new Map();
const historyKey = () => crypto.randomUUID?.() ?? String(Math.random());
let entry = history.state?.chapter ?? historyKey();
history.replaceState({ chapter: entry }, '');
function remember() {
  const active = (k) => $('[data-' + k + '][aria-pressed="true"]', frame)?.dataset[k];
  trail.set(entry, {
    y: scrollY,
    suite: active('suite'),
    meal: active('meal'),
    walk: active('walk'),
    question: all('.questions details').findIndex((q) => q.open),
  });
}
function page() {
  const key = location.hash.slice(1);
  route = Object.hasOwn(paths, key) ? key : 'home';
  const title = t.nav[route] ?? t.names[roomsKeys.indexOf(route)];
  document.title = `${route === 'home' ? t.title : title} · Cima Lèra`;
  for (const a of all('[data-lang]'))
    a.href = '?lang=' + a.dataset.lang + (key === route ? '#' + route : '');
  for (const a of all('header nav a,#directory nav a,footer nav a')) {
    if (a.hash === '#' + route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  frame.innerHTML = render(route, title);
  if (route === 'home') bindSlides($('.hero'), photos.slice(0, 4), 0);
  tick();
  initSections();
  const restore = trail.get(entry);
  if (restore) {
    for (const key of ['suite', 'meal', 'walk']) {
      if (restore[key] != null) $('[data-' + key + '="' + restore[key] + '"]', frame)?.click();
    }
    const question = all('.questions details')[restore.question];
    if (question) question.open = true;
  }
  window.scrollTo({ top: restore?.y ?? 0, behavior: 'instant' });
  scrollEffects();
}
function change() {
  for (const modal of all('dialog[open]')) modal.close();
  const visit = () => {
    page();
    frame.focus({ preventScroll: true });
  };
  if (!document.startViewTransition || reduced.matches) return visit();
  const transition = document.startViewTransition(visit);
  // A second navigation can cancel the animation before the first frame.
  // The browser still applies the route update in that case.
  transition.ready.catch((error) => {
    if (error.name !== 'AbortError') throw error;
  });
}
history.scrollRestoration = 'manual';
window.addEventListener('popstate', (e) => {
  remember();
  entry = e.state?.chapter ?? historyKey();
  if (!e.state?.chapter) history.replaceState({ chapter: entry }, '');
  change();
});
const smooth = () => (reduced.matches ? 'instant' : 'smooth');
document.addEventListener('click', (e) => {
  const target = e.target.closest('a, button');
  if (!e.target.closest('.lang')) $('.lang').open = false;
  if (!target || target.closest('#stay-planner')) return;
  if (target.hasAttribute('data-dismiss')) target.closest('dialog').close();
  if (menu.open && target.closest('dialog') === menu) menu.close();
  if (target.matches('[data-gallery]')) gallery(target.dataset.gallery || paths[route]);
  if (target.hasAttribute('data-plan'))
    openPlan({
      fallbackRoom: roomsKeys.indexOf(route),
      room: target.dataset.room == null ? undefined : +target.dataset.room,
      extra: target.dataset.extra == null ? undefined : +target.dataset.extra,
    });
  if (target.matches('[data-top]')) window.scrollTo({ top: 0, behavior: smooth() });
  if (target.matches('[data-scroll]')) frame.children[1]?.scrollIntoView({ behavior: smooth() });
  if (target.matches('#skip')) {
    e.preventDefault();
    frame.focus();
    return;
  }
  if (target.matches('a[href^="#"]') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    if (target.hash === '#' + route) {
      window.scrollTo({ top: 0, behavior: smooth() });
      return;
    }
    remember();
    entry = historyKey();
    history.pushState({ chapter: entry }, '', target.hash);
    change();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('.lang').open) {
    $('.lang').open = false;
    $('.lang summary').focus();
  }
});
function scrollEffects() {
  mast.classList.toggle('raised', scrollY > 60);
  if (!reduced.matches && scrollY < innerHeight * 1.3)
    frame.style.setProperty('--travel', Math.round(scrollY * 0.21) + 'px');
}
window.addEventListener('scroll', scrollEffects, { passive: true });

// Chapters share one type scale and one source of prices and names with the planner.
const flourish = (s) => s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
const eyebrow = (s) => `<p class="eyebrow">${s}</p>`;
const stack = (tag, title, body, actions = '') =>
  `<div class="prose" data-rise>${eyebrow(tag)}<h2>${flourish(title)}</h2><p class="story">${body}</p>${actions}</div>`;
const pane = (name, klass = '') =>
  `<button class="pane ${klass}" data-gallery="${name}" aria-label="${t.galleryOpen} · ${t.captions[name]}">${photo(name)}<span>${icon('plus')}</span></button>`;
const money = (v) =>
  new Intl.NumberFormat(rtl ? 'ar-EG-u-nu-latn' : lang === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(v);
const facts = (i) => [
  rooms[i].size + ' ' + t.units,
  i === 2 ? t.four : t.two,
  t.beds[i],
  t.views[i],
  money(rooms[i].rate),
];
const rate = (i) => `<span class="rate">${t.rate} <bdi>${money(rooms[i].rate)}</bdi> ${t.night}</span>`;
const switcher = (items, attr) =>
  `<div class="switch">${items.map((n, i) => `<button ${attr}="${i}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div>`;
const textLink = (k, v) => `<button class="line-link" data-gallery="${k}">${mosaic}${v}</button>`;
function cinema(k, tag, title, body, cta, flip = false) {
  return `<section class="cinema ${flip ? 'reverse' : ''}">
 <div class="duo" data-rise>${pane(k[0])}${pane(k[1])}</div>
 ${stack(tag, title, body, cta)}</section>`;
}
function marquee(k, tag, title, copy, action) {
  return `<section class="marquee">${photo(k)}${stack(tag, title, copy, action)}</section>`;
}
function suite(i) {
  return `<div class="showcase" data-room-panel="${i}">
 ${pane(roomsKeys[i])}
 <div class="blurb">
 <span class="micro">${facts(i).slice(0, 2).join(' &nbsp; · &nbsp; ')}</span>
 <h3>${t.names[i]}</h3><p class="story">${t.summaries[i]}</p>${rate(i)}
 ${go(roomsKeys[i], t.view)}</div></div>`;
}
function roomsViewer() {
  return `<section class="viewer" data-rise>
 <div class="spread"><h2>${flourish(t.roomsTitle)}</h2>${go('suites', t.compare)}</div>
 ${switcher(t.names, 'data-suite')}
 <div id="room-display" aria-live="polite">${suite(0)}</div></section>`;
}
function welcome() {
  return (
    hero() +
    cinema(['lounge', 'close'], t.about, ...t.intro, textLink('lodge', t.galleryOpen)) +
    roomsViewer() +
    marquee('pool', t.spaTag, t.spaTitle, t.spaIntro, go('spa', t.spaLink)) +
    cinema(['table', 'pasta'], t.foodTag, t.foodTitle, t.foodIntro, go('dining', t.foodLink), true) +
    `<section class="guide-link">${stack(t.nav.valley, t.valleyTitle, t.valleyText, go('valley', t.valleyLink, 'action'))}
 <a href="#valley" aria-label="${t.valleyLink}"><img loading="lazy" src="media/journal/map.webp" alt="" width="1536" height="1024"><span class="pin-dot" aria-hidden="true">${crest}</span></a></section>`
  );
}
function chapter(title, tag = t.location, body = '', cta = explore) {
  return `<section class="chapter chapter-${route}">${photo(paths[route], true, '')}
 <div class="chapter-name">${eyebrow(tag)}<h1>${flourish(title)}</h1>${body ? `<p class="story">${body}</p>` : ''}</div>${cta}</section>`;
}
function compare() {
  return `<section class="compare">
 <div class="spread"><h2>${t.compare}</h2>${plan()}</div>
 <div class="quick-list">
 ${roomsKeys.map((key, i) => link(key, `<span>${t.names[i]}</span><span>${facts(i)[1]}</span><bdi>${money(rooms[i].rate)}</bdi>${icon('arrow')}`)).join('')}
 <p>${t.parts[4]}</p></div>
 <div class="comparisons">${roomsKeys
   .map(
     (key, i) => `<article data-rise>
 <a href="#${key}">${photo(key)}<h3>${t.names[i]}</h3></a>
 <p class="story">${t.summaries[i]}</p>${stats(i)}
 <div>${go(key, t.view)}</div></article>`,
   )
   .join('')}</div></section>`;
}
function stats(i) {
  const values = facts(i);
  return `<dl class="spec">${t.parts.map((label, k) => `<div><dt>${label}</dt><dd><bdi>${values[k]}</bdi></dd></div>`).join('')}</dl>`;
}
function included() {
  return `<div class="included"><h3>${t.included}</h3>
 <ul>${t.amenities.map((a) => `<li>${icon('check')} ${a}</li>`).join('')}</ul></div>`;
}
function roomPage(i) {
  const key = roomsKeys[i],
    j = (i + 1) % 3;
  return (
    chapter(t.names[i], t.nav.suites, t.summaries[i]) +
    `<section class="layout">
 <div class="prose" data-rise>${go('suites', t.all)}<h2>${t.names[i]}</h2>
 <p class="story">${t.details[i]}</p>${stats(i)}${plan(t.select, `data-room="${i}"`)}</div>
 <figure data-rise><img src="media/${key}-plan.svg" width="720" height="480" loading="lazy" alt="${t.floor} · ${t.names[i]}">
 <figcaption class="eyebrow">${t.floor} &nbsp; · &nbsp; ${rooms[i].size} ${t.units}</figcaption></figure></section>` +
    included() +
    nextChapter(roomsKeys[j], t.names[j], t.nextRoom)
  );
}
const nextChapter = (k, title = t.nav[k], tag = t.more) =>
  `<a class="continue" href="#${k}">${photo(paths[k], '', '')}<div>${eyebrow(tag)}<span>${title} ${icon('arrow')}</span></div></a>`;
const timeRange = (s) => `<bdi dir="ltr">${s}</bdi>`;
const details = (rows, meta = []) =>
  `<dl class="items">${rows.map(([name, desc], i) => `<div><dt>${name}</dt><dd>${desc}</dd>${meta[i] ? `<dd class="item-aside">${meta[i]}</dd>` : ''}</div>`).join('')}</dl>`;
function dishes(i) {
  return `<div class="dish"><div class="spread">${eyebrow(t.price[i])}${timeRange(i === 0 ? '07:00 – 10:30' : '18:30 – 21:30')}</div>
 ${details(t.foodMenus[i], i === 0 ? [] : [14, 21, 33, 12].map(money))}</div>`;
}
function dining() {
  return (
    chapter(t.foodTitle, t.foodTag, t.foodIntro) +
    `<section class="split" data-rise>${pane('pasta')}
 <div class="prose">${eyebrow(t.nav.dining)}<h2>${t.menuTitle}</h2>
 ${switcher(t.meals, 'data-meal')}<div id="menu-display" aria-live="polite">${dishes(0)}</div><p class="fine">${t.diet}</p></div></section>` +
    marquee('craft', t.foodTag, ...t.foodStory, plan()) +
    nextChapter('spa')
  );
}
function spa() {
  return (
    chapter(t.spaTitle, t.spaTag, t.spaIntro) +
    `<section class="split reverse" data-rise>${pane('sauna')}
 <div class="prose">${eyebrow(t.day)}<h2>${t.spaDetails}</h2>
 ${details(t.spaList, ['07:00 – 21:00', '14:00 – 19:00', '10:00 – 19:00'].map(timeRange))}</div></section>` +
    marquee('still', t.spaHour, ...t.spaStory, plan(t.spaExtra, 'data-extra="0"')) +
    nextChapter('valley')
  );
}
function questions() {
  return `<section class="questions" data-rise>
 <div>${eyebrow(t.info)}<h2>${t.faqTitle}</h2></div>
 <div>${t.faq
   .map(
     ([q, a]) => `<details name="practical"><summary>${q}${icon('plus')}</summary>
 <p class="story">${a}</p></details>`,
   )
   .join('')}</div></section>`;
}
function arrival() {
  return (
    chapter(t.arrivalTitle, t.nav.arrival) +
    cinema(
      ['lodge', 'forest'],
      t.transferRate,
      t.nav.arrival,
      t.arrivalIntro,
      `<div class="journey">${plan(t.transfer, 'data-extra="1"')}</div>`,
    ) +
    questions() +
    nextChapter('suites')
  );
}
function render(k, title) {
  switch (k) {
    case 'home':
      return welcome();
    case 'suites':
      return chapter(title, t.sleep) + compare() + included() + nextChapter('dining');
    case 'dining':
      return dining();
    case 'spa':
      return spa();
    case 'arrival':
      return arrival();
    case 'valley':
      return (
        chapter(t.valleyTitle, title, t.valleyText) +
        valley(lang) +
        questions() +
        nextChapter('arrival')
      );
    default:
      return roomPage(roomsKeys.indexOf(k));
  }
}
let observer;
function initSections() {
  if (route === 'valley') initValley(lang);
  for (const [name, id, renderItem] of [
    ['suite', '#room-display', suite],
    ['meal', '#menu-display', dishes],
  ]) {
    const buttons = all('[data-' + name + ']');
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          buttons.forEach((el) => el.setAttribute('aria-pressed', el === b));
          $(id).innerHTML = renderItem(i);
        }),
    );
  }
  observer?.disconnect();
  if (!('IntersectionObserver' in window) || reduced.matches) return;
  observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add('revealed');
        observer.unobserve(target);
      }),
    { rootMargin: '0px 0px 4% 0px' },
  );
  for (const el of all('[data-rise]')) observer.observe(el);
}

nav();
page();
openPlan = setupPlanner({ lang, roomNames: t.names });
