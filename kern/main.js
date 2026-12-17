import { services as times } from './calendar/schedule.mjs';
const code = new URLSearchParams(location.search).get('lang');
const lang = ['ar', 'de'].includes(code) ? code : 'en',
  rtl = lang === 'ar';
const root = document.documentElement;
root.lang = lang;
root.dir = rtl ? 'rtl' : 'ltr';
const t = (await import(`./${lang}.js`)).default;
const $ = (s, p = document) => p.querySelector(s),
  all = (s, p = document) => Array.from(p.querySelectorAll(s));
const main = $('main'),
  nav = $('#site-nav'),
  menu = $('#menu'),
  info = $('#info');
const prefersStill = matchMedia('(prefers-reduced-motion: reduce)');
const dir = rtl ? -1 : 1;
const keys = Object.keys(t.names);
const shots = { consult: 'conversation', stride: 'shoe', performance: 'bike', follow: 'practice' };
const titles = { ...t.nav, ...t.names };
const locales = { en: 'English', de: 'Deutsch', ar: 'العربية' };
const pages = ['care', 'doctor', 'lab', 'guide'];
const study =
  'https://amerkallajo.github.io/' + (rtl ? '' : 'portfolio/' + lang + '/') + 'case-studies/kern/';
const paths = {
  arrow: '<path d="M2 12h19m-8-8 8 8-8 8"/>',
  back: '<path d="M22 12H3m8-8-8 8 8 8"/>',
  next: '<path d="M5 19 19 5M5 5h14v14"/>',
  plus: '<path d="M12 3v18M3 12h18"/>',
  cross: '<path d="M5 5l14 14m0-14L5 19"/>',
  down: '<path d="M12 2v20M4 14l8 8 8-8"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 9h18M3 15h18"/>',
  menu: '<path d="M1 8h22M1 16h22"/>',
  play: '<path fill="currentColor" stroke="none" d="M6 3.5 21 12 6 20.5Z"/>',
  print: '<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6z"/>',
  clock: '<circle cx="12" cy="12" r="9.3"/><path d="M12 6v6l4 2"/>',
};
const ico = (k) =>
  `<svg aria-hidden="true" class="i i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">${paths[k]}</svg>`;
const num = (i) => String(i + 1).padStart(2, '0');
const logo = `<a href="#home" class="kern" aria-label="Kern · ${t.nav.home}" dir="ltr"><svg viewBox="0 0 52 48" aria-hidden="true"><path d="M12 3h7L8 45H1zm11 0h9l-4 15L42 3h10L32 24l10 21H31l-7-16-4 16h-9z"/></svg>KERN</a>`;
const link = (k, s = titles[k], cls = '') => `<a href="#${k}" class="${cls}">${s}</a>`;
const action = (k, s = titles[k], cls = 'solid') => link(k, s + ico('next'), 'act ' + cls);
const image = (k, pre = false) =>
  `<img src="images/${k}.webp" alt="${t.alt[k]}" ${pre ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const tag = (s) => `<span class="code marker">${s}</span>`;
const duration = (k) => `<span class="duration">${ico('clock')} ${times[k]} ${t.min}</span>`;
const dismiss = `<button class="round close" aria-label="${t.close}" data-close>${ico('cross')}</button>`;
const languages = Object.entries(locales)
  .map(
    ([k, v]) => `<a lang="${k}" data-locale="${k}" ${k === lang ? 'aria-current="true"' : ''}>${v}</a>`,
  )
  .join('');
const headerLinks = pages.map((k) => link(k)).join('');
const title = (s, type = 1) => `<h${type} class="title">${s}<b>.</b></h${type}>`;
const languageMenu = `<details class="locale"><summary aria-label="${t.lang} · ${locales[lang]}">${ico('globe')}${lang.toUpperCase()} ${ico('chevron')}</summary><div>${languages}</div></details>`;
const plate = `<span class="code specialty">${t.brand}</span>`;
let route,
  service,
  dispose = () => {},
  slide = 0,
  packed = {},
  choice = 'consult',
  run = 0;
function shell() {
  $('#skip').textContent = t.skip;
  $('#skip').onclick = (e) => {
    e.preventDefault();
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  nav.innerHTML = `<div class="frame bar"><div class="identity">${logo}${plate}</div>
 <nav aria-label="${t.navTitle}">${headerLinks}</nav>
 <div class="tools">${languageMenu}${action('appointments', t.nav.appointments, 'visit')}<button class="hamb" aria-label="${t.open}" aria-haspopup="dialog">${ico('menu')}</button></div></div>`;
  menu.setAttribute('aria-label', t.navTitle);
  menu.innerHTML = `<div class="frame"><div class="bar">${logo}${dismiss}</div><nav>${[...pages, 'appointments'].map((k) => link(k, titles[k] + ico('next'))).join('')}</nav><div class="languages">${languages}</div></div>`;
  info.setAttribute('aria-label', t.info);
  info.innerHTML = `<div class="split">${tag(t.info)}${dismiss}</div><p>${t.about}</p><p>${t.privacy}</p>`;
  $('#foot').innerHTML = `<div class="frame">
 <div class="foot-top"><div class="identity">${logo}${plate}</div><button class="to-top" data-top>${t.top} ${ico('down')}</button></div>
 <div class="foot-body"><div><strong>${t.drName}</strong><p>${t.city}</p></div><nav>${headerLinks}${link('appointments')}</nav><div class="languages">${languages}</div></div>
 <div class="foot-end"><p>${t.emergency}</p><button data-info>${t.info}</button><span>${t.credit} <a href="${study}">${t.name} ${ico('next')}</a></span></div></div>`;
  $('.hamb').onclick = () => menu.showModal();
  $('[data-info]').onclick = () => info.showModal();
  $('[data-top]').onclick = () => {
    window.scrollTo({ top: 0, behavior: prefersStill.matches ? 'instant' : 'smooth' });
    $('.kern').focus({ preventScroll: true });
  };
  for (const d of [info, menu]) {
    $('[data-close]', d).onclick = () => d.close();
    d.onclick = (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom)
        d.close();
    };
  }
  const details = $('.locale');
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && details.open) {
      details.open = false;
      $('summary', details).focus();
    }
  });
  for (const event of ['focusin', 'click'])
    document.addEventListener(event, (e) => {
      if (!details.contains(e.target)) details.open = false;
    });
}
function hero() {
  return `<section class="hero" aria-label="${t.hero.tag}">
 <div class="scenes">${['run', 'serve', 'leap'].map((k, i) => `<div class="shot ${k} ${i === slide ? 'current' : ''}" aria-hidden="${i !== slide}">${image(k, i === slide)}</div>`).join('')}</div>
 <div class="frame hero-space">
 <div class="hero-content">
 ${tag(t.hero.tag)}
 <h1 class="slogan"><span>${t.hero.lines[0]}</span><span>${t.hero.lines[1]}<b>.</b></span></h1>
 <p>${t.hero.intro}</p>
 <div class="hero-actions">${action('care', t.hero.cta)}${link('lab', `<i>${ico('play')}</i>${t.hero.lab}`, 'watch')}</div>
 </div>
 <div class="hero-edge"><button class="scroll code" data-scroll>${ico('down')}${t.scroll}</button>
 <div class="pager"><span class="scene-name code" aria-live="polite"></span><span class="indicator" dir="ltr"><span></span><i></i>03</span>
 <button class="round prev" aria-label="${t.prev}">${ico('back')}</button><button class="round next" aria-label="${t.next}">${ico('arrow')}</button></div>
 </div></div></section>`;
}
function sequence() {
  const host = $('.hero'),
    shots = all('.shot', host);
  function show(i) {
    slide = (i + 3) % 3;
    shots.forEach((s, j) => {
      s.classList.toggle('current', j === slide);
      s.setAttribute('aria-hidden', slide !== j);
    });
    $('.indicator span', host).textContent = num(slide);
    $('.indicator i', host).style.setProperty('--pos', slide);
    $('.scene-name', host).textContent = t.hero.sports[slide];
  }
  show(slide);
  $('.prev', host).onclick = () => show(slide - 1);
  $('.next', host).onclick = () => show(slide + 1);
  host.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(slide + (e.key === 'ArrowRight' ? dir : -dir));
    }
  };
  let start;
  host.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches[0];
    },
    { passive: true },
  );
  host.addEventListener(
    'touchend',
    (e) => {
      if (!start) return;
      const x = e.changedTouches[0];
      if (Math.abs(x.clientX - start.clientX) > Math.max(56, Math.abs(x.clientY - start.clientY) * 1.6))
        show(slide + (start.clientX > x.clientX ? dir : -dir));
      start = null;
    },
    { passive: true },
  );
  $('[data-scroll]').onclick = () => {
    const el = $('.care');
    el.scrollIntoView({ behavior: prefersStill.matches ? 'instant' : 'smooth' });
    el.focus({ preventScroll: true });
  };
}

function care(inner = false) {
  return `<section class="frame care section" tabindex="-1">
 <div class="opening"><div>${tag(t.careTag)}${title(t.careTitle, inner ? 1 : 2)}</div><p>${t.careIntro}</p></div>
 <div class="choices">${keys
   .map((k, i) =>
     link(
       k,
       `<div class="media">${image(shots[k], inner && i < 2)}<span class="code" dir="ltr">/  ${num(i)}</span></div>
 <div class="choice-copy">${duration(k)}<h${inner ? 2 : 3}>${t.names[k]}</h${inner ? 2 : 3}><p>${t.services[k].short}</p><span class="details">${t.more} ${ico('next')}</span></div>`,
       'choice rise',
     ),
   )
   .join('')}</div>
 ${inner ? `<div class="unsure"><h2>${t.unsure}</h2><p>${t.start}</p>${action('consult', t.names.consult, 'dark')}</div>` : ''}
 </section>`;
}
const cta = () =>
  `<section class="closer"><div class="frame"><h2>${t.closing}</h2>${action('appointments', t.nav.appointments, 'dark')}</div></section>`;
function profile(inner = false) {
  return `<section class="profile ${inner ? 'inner' : 'tease'}"><div class="frame profile-grid">
 <div class="media rise">${image('doctor', inner)}</div>
 <div class="profile-copy">${tag(t.doctorTag)}${title(t.drName, inner ? 1 : 2)}
 <blockquote>${t.quote}</blockquote><p>${t.bio}</p>
 ${inner ? `<p>${t.background}</p><p>${t.approach}</p>${action('care', t.nav.care, 'dark')}` : action('doctor', t.meet, 'dark')}</div>
 </div></section>`;
}
function practice() {
  return `<section class="frame section practice"><div class="media rise">${image('practice')}</div>
 <div class="practice-copy"><div>${tag(t.location)}${title(t.room, 2)}<p>${t.roomDesc}</p></div>
 <div class="hours"><h2>${t.hours}</h2><dl><div><dt>${t.week}</dt><dd dir="ltr">08:00 – 12:00<br>14:00 – 18:00</dd></div><div><dt>${t.fri}</dt><dd dir="ltr">08:00 – 12:00</dd></div></dl><p>${t.hoursNote}</p>${link('guide', t.guideLink + ico('next'), 'details')}</div></div></section>`;
}
function lab(inner = false) {
  if (!inner)
    return `<section class="lab-intro"><div class="frame"><div>${tag(t.labTag)}${title(t.labTitle, 2)}<p>${t.labTease}</p>${action('lab', t.labOpen)}</div><div id="motion-study" class="mini"></div></div></section>`;
  return `<section class="lab-page frame section"><div class="opening"><div>${tag(t.labTag)}${title(t.labTitle)}</div><p>${t.labIntro}</p></div><div id="motion-study"></div>
 <div class="lab-after"><h2>${t.labDetail}</h2><p>${t.labNote}</p>${action('stride')}</div></section>`;
}
function servicePage(k) {
  const data = t.services[k];
  return `<article class="frame service-page section">
 <div class="service-lead"><div>${link('care', ico('back') + t.all, 'crumb code')}${title(lang === 'de' && k === 'consult' ? 'Sport-<br>sprechstunde' : t.names[k])}${duration(k)}
 <p>${data.lead}</p>${action('appointments/' + k, t.find, 'dark')}</div><div class="media">${image(shots[k], true)}</div></div>
 <div class="steps"><div>${tag(t.nav.doctor)}${title(t.steps, 2)}</div>
 <ol>${data.steps.map(([name, body], i) => `<li class="rise"><span class="code">${num(i)}</span><div><h3>${name}</h3><p>${body}</p></div></li>`).join('')}</ol></div>
 <div class="bring"><h2>${t.bring}</h2><p>${data.bring}</p>${action('guide/' + k, t.nav.guide, 'dark')}</div>
 ${k === 'stride' ? link('lab', ico('play') + t.labOpen + ico('arrow'), 'practice-lab') : ''}
 </article>
 <section class="frame others">${tag(t.other)}<div>${keys
   .filter((s) => s !== k)
   .map((s) => link(s, t.names[s] + ico('next')))
   .join('')}</div></section>`;
}
function guide() {
  choice = service || choice;
  return `<section class="frame guide section"><div class="opening"><div>${tag(t.guideTag)}${title(t.guideTitle)}</div><p>${t.guideIntro}</p></div>
 <div class="packing"><div><h2>${t.list}</h2>
 <label for="type">${t.select}</label><select id="type">${keys.map((k) => `<option value="${k}" ${k === choice ? 'selected' : ''}>${titles[k]}</option>`).join('')}</select>
 <span class="print-only">${t.drName} · ${t.city}</span></div>
 <div><div id="pack"></div><div class="check-end"><span id="count" aria-live="polite"></span><button class="reset">${t.reset}</button><button class="print">${ico('print')}${t.print}</button></div></div></div>
 <div class="faq"><div>${tag(t.nav.guide)}${title(t.faq, 2)}</div>
 <div>${t.questions.map(([q, a]) => `<details><summary>${q}${ico('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}
function setupGuide() {
  const host = $('#pack');
  function update() {
    const list = [...t.common, ...t.extras[choice]];
    packed[choice] ??= new Set();
    const done = packed[choice];
    host.innerHTML = list
      .map(
        (s, i) =>
          `<label><input type="checkbox" ${done.has(i) ? 'checked' : ''}><span>${s}</span></label>`,
      )
      .join('');
    const total = () => ($('#count').textContent = `${done.size} / ${list.length} ${t.ready}`);
    total();
    all('input', host).forEach(
      (el, i) =>
        (el.onchange = () => {
          el.checked ? done.add(i) : done.delete(i);
          total();
        }),
    );
  }
  $('#type').onchange = (e) => {
    choice = e.target.value;
    history.replaceState(history.state, '', '#guide/' + choice);
    service = choice;
    langLinks();
    update();
  };
  $('.reset').onclick = () => {
    packed[choice].clear();
    update();
  };
  $('.print').onclick = () => window.print();
  update();
}
function appointments() {
  return `<section class="frame section booking"><div class="opening"><div>${tag(t.city)}${title(t.apptTitle)}</div><p>${t.apptIntro}</p></div><div id="calendar"></div></section>`;
}
function render() {
  switch (route) {
    case 'home':
      return hero() + care() + profile() + lab() + cta();
    case 'care':
      return care(true) + cta();
    case 'doctor':
      return profile(true) + practice() + cta();
    case 'lab':
      return lab(true);
    case 'guide':
      return guide() + cta();
    case 'appointments':
      return appointments();
    default:
      return servicePage(route);
  }
}
function langLinks() {
  for (const a of all('[data-locale]'))
    a.href = '?lang=' + a.dataset.locale + (route === 'home' ? '' : location.hash);
}
function page(saved) {
  dispose();
  const session = ++run;
  const [r, s, date, clock] = location.hash.slice(1).split('/');
  route = Object.hasOwn(titles, r) ? r : 'home';
  service = ['appointments', 'guide'].includes(route) && keys.includes(s) ? s : null;
  root.dataset.page = route;
  document.title = route === 'home' ? t.title : titles[route] + ' · Kern';
  langLinks();
  const curr = keys.includes(route) ? 'care' : route;
  for (const a of all('nav a,.tools a.act')) {
    if (a.matches('.visit')) a.href = '#appointments' + (keys.includes(route) ? '/' + route : '');
    if (a.hash === '#' + curr) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  main.innerHTML = render();
  if (route === 'home') sequence();
  if (route === 'guide') {
    setupGuide();
    for (const i of saved?.opened || []) all('.faq details')[i].open = true;
  }
  const stops = [];
  if (route === 'appointments') {
    import('./calendar/calendar.js').then(({ mountCalendar }) => {
      if (run === session)
        stops.push(
          mountCalendar($('#calendar'), lang, service || 'consult', t.names, {
            date,
            clock,
            onChange(type, day, time) {
              if (run !== session) return;
              service = type;
              history.replaceState(history.state, '', '#appointments/' + type + '/' + day + '/' + time);
              langLinks();
            },
          }),
        );
    });
  }
  let observer;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            observer.unobserve(e.target);
            e.target.classList.add('in');
            if (e.target.id === 'motion-study') loadLab();
          }
      },
      { rootMargin: '0px 0px 50px' },
    );
    if (!prefersStill.matches) for (const e of all('.rise')) observer.observe(e);
  }
  function loadLab() {
    import('./lab/lab.js').then(({ mountLab }) => {
      if (run === session)
        stops.push(mountLab($('#motion-study'), lang, { compact: route === 'home' }));
    });
  }
  if ($('#motion-study')) {
    if (!observer || route === 'lab') loadLab();
    else observer.observe($('#motion-study'));
  }
  dispose = () => {
    observer?.disconnect();
    stops.forEach((stop) => stop?.());
  };
  window.scrollTo({ top: saved?.y || 0, behavior: 'instant' });
}
const positions = new Map();
let key = 0;
const save = () =>
  positions.set(key, {
    y: scrollY,
    opened: all('.faq details')
      .map((d, i) => (d.open ? i : -1))
      .filter((i) => i >= 0),
  });
history.scrollRestoration = 'manual';
history.replaceState({ key }, '');
const paint = () => {
  const update = () => {
    page(positions.get(key));
    main.focus({ preventScroll: true });
  };
  if (prefersStill.matches || !document.startViewTransition) return update();
  const tr = document.startViewTransition(update);
  tr.ready.catch((e) => {
    if (e.name !== 'AbortError') throw e;
  });
};
addEventListener('popstate', (e) => {
  save();
  key = e.state?.key ?? performance.now();
  menu.close();
  info.close();
  paint();
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.id === 'skip')
    return;
  e.preventDefault();
  menu.close();
  info.close();
  if (a.hash === location.hash) {
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return;
  }
  save();
  key = performance.now();
  history.pushState({ key }, '', a.hash);
  paint();
});
shell();
page();
const pin = () => nav.classList.toggle('scrolled', scrollY > 45);
addEventListener('scroll', pin, { passive: true });
pin();
