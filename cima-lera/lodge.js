import { icon } from './icons.js';
import {
  dateAt,
  iso,
  today,
  availability,
  defaultStay,
  maxNights,
  horizon,
  rooms,
  supplements,
  quote,
} from './stay.mjs';
import { en } from './copy.js';
import { de } from './de.js';
import { ar } from './ar.js';
const languages = { en, de, ar };
const url = new URL(location.href);
let t, lang, locale;
const $ = (selector) => document.querySelector(selector);
const actions = (id, content, cls = '', attrs = '') =>
  `<button type="button" class="${cls}" data-act="${id}" ${attrs}>${content}</button>`;
const brand = `<a class="brand" href="#lodge" dir="ltr"><img src="media/crest.svg" width="52" height="39" alt="">Cima Lèra</a>`;
const language = () =>
  `<label class="language">${icon('globe')}<bdi>${lang.toUpperCase()}</bdi>${icon('down')}<select aria-label="${t.lang}"><option value="en">English</option><option value="de">Deutsch</option><option value="ar">العربية</option></select></label>`;
const nav = () =>
  t.nav.map((label, i) => `<a href="#${['lodge', 'suites', 'experiences'][i]}">${label}</a>`).join('');
const field = (id, label, value, shape) =>
  actions(
    id,
    `${icon(shape)}<span><small>${label}</small><strong>${value}</strong></span>${icon('down')}`,
    'field',
  );
const photo = ['lodge', 'pine', 'ridge', 'loft'];
const now = today();
let stay = defaultStay(now);
let slide = 0;

const format = (d, options) => dateAt(d).toLocaleDateString(locale, { timeZone: 'UTC', ...options });
const dateText = (d) => format(d, { day: 'numeric', month: 'short', year: 'numeric' });
const compact = (d) => format(d, { day: 'numeric', month: 'short' });
const amount = (value) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(
    value,
  );
const price = (value) => '<bdi>' + amount(value) + '</bdi>';
const panel = $('dialog');
let screen = '',
  month,
  draft,
  editing = 'arrival',
  back = '';
let opener;
panel.addEventListener('close', () => {
  // Language changes replace the original controls while the sheet is open.
  if (opener && !opener.node.isConnected) $(opener.selector)?.focus({ preventScroll: true });
  opener = null;
});
const lastDay = now + horizon;
const monthStart = (d, offset = 0) =>
  Date.UTC(dateAt(d).getUTCFullYear(), dateAt(d).getUTCMonth() + offset, 1) / 86400000;

function renderHome() {
  $('#home').innerHTML = `
   <header>${brand}<nav>${nav()}</nav>
   <div class="tools">${language()}${actions('book', t.book, 'outline')}${actions('menu', icon('menu'), 'menu', `aria-label="${t.menu}"`)}</div></header>
   <div class="center">
     <div class="intro">
       <p class="eyebrow">${t.place}</p>
       <h1>${t.headline[0]}<br><i>${t.headline[1]}</i></h1>
       <p class="subline">${t.intro}</p>
       <a class="discover" href="#suites">${t.explore}${icon('arrow', 'forward')}</a>
     </div>
     <div class="pager" dir="ltr">
       <span class="counter" aria-live="polite">01</span><span class="rule"></span>04
       ${actions('prev', icon('arrow', 'reverse'), 'round', `aria-label="${t.prev}"`)}
       ${actions('next', icon('arrow'), 'round', `aria-label="${t.next}"`)}
     </div>
   </div>
   <div id="availability" class="bar">
     ${field('arrival', t.checkIn, compact(stay.arrival), 'calendar')}${field('departure', t.checkOut, compact(stay.departure), 'calendar')}
     ${field('guests', t.guests, stay.guests, 'guest')}
     ${actions('search', t.check + icon('arrow', 'forward'), 'primary')}
   </div>
   <div class="disclaimer">${t.notice}</div>`;
}

function renderStory() {
  $('#story').innerHTML = `
  <section id="suites" aria-labelledby="suites-title">
    <div class="section-head"><div><p class="eyebrow">${t.section}</p><h2 id="suites-title">${t.rooms}</h2></div><p>${t.stay}</p></div>
    <div class="collection">${t.names
      .map(
        (name, i) => `<article>
      <div class="frame"><img loading="lazy" src="media/${photo[i + 1]}.webp" alt="${t.photos[i + 1]}" width="1536" height="1024"></div>
      <div class="spec">${rooms[i].size} <span class="unit">${t.size}</span> · ${t.capacity} ${t.party(rooms[i].capacity)}</div>
      <h3>${name}</h3><p>${t.descriptions[i]}</p>
      <p class="price">${t.rate} ${price(rooms[i].rate)} ${t.per}</p>
      ${actions('suite-' + i, t.select + icon('arrow', 'forward'), 'discover')}
    </article>`,
      )
      .join('')}</div>
  </section>
  <section id="experiences" aria-labelledby="experiences-title">
    <div><p class="eyebrow">${t.details}</p><h2 id="experiences-title">${t.extraTitle}</h2>${actions('book', t.plan + icon('arrow', 'forward'), 'primary')}</div>
    <div>${t.extras.map((name, i) => `<article>${icon(i ? 'car' : 'spa')}<div><h3>${name}</h3><p>${t.about[i]}</p></div><strong>${price(supplements[i])}<small>${t.label}</small></strong></article>`).join('')}</div>
  </section>
  <footer>${brand}<span>${t.notice}</span><a href="${lang === 'ar' ? '/' : '/portfolio/' + lang + '/'}#project-cima-lera">${t.portfolio}</a><a href="#lodge">${t.top} ↑</a></footer>`;
}
function localize(code) {
  lang = Object.hasOwn(languages, code) ? code : 'en';
  t = languages[lang];
  locale = { en: 'en-GB', de: 'de-DE', ar: 'ar-EG-u-nu-latn' }[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = 'Cima Lèra | ' + t.title;
  $('meta[name=description]').content = t.intro + ' ' + t.notice;
  renderHome();
  renderStory();
  $('.view img').alt = t.photos[slide];
  $('.counter').textContent = '0' + (slide + 1);
  if (panel.open) show(screen, 'language');
  document.querySelectorAll('select').forEach((select) => (select.value = lang));
}
localize(url.searchParams.get('lang'));
document.addEventListener('change', (e) => {
  if (e.target.matches('.language select')) {
    const updated = new URL(location.href);
    updated.searchParams.set('lang', e.target.value);
    history.replaceState(null, '', updated);
    localize(e.target.value);
    $(panel.open ? 'dialog select' : 'header select').focus({ preventScroll: true });
  }
});

const arrow = icon('arrow', 'forward');
const actionButton = (id, label) => actions(id, label + arrow, 'primary full');
const iconButton = (id, glyph, text, extra = '') =>
  actions(id, glyph, 'round', `aria-label="${text}" ${extra}`);
const linkButton = (id, label) => actions(id, label, 'text-link');
const active = (value) => `aria-pressed="${value}"`;
const block = (condition) => (condition ? 'disabled' : '');

function dateSelector() {
  const first = editing === 'arrival' ? now : draft.arrival + 1;
  const last = editing === 'arrival' ? lastDay - 1 : Math.min(lastDay, draft.arrival + maxNights);
  const offset = (dateAt(month).getUTCDay() + 6) % 7;
  const following = monthStart(month, 1);
  const focusedDay =
    draft[editing] >= month && draft[editing] < following ? draft[editing] : Math.max(month, first);
  let grid = '<div class="days">';
  for (let i = 0; i < 7; i++) grid += `<small>${format(month - offset + i, { weekday: 'short' })}</small>`;
  for (let i = 0; i < offset; i++) grid += '<span></span>';
  for (let d = month; d < following; d++) {
    const limit = d < first || d > last;
    const end = d === draft.arrival || d === draft.departure;
    const between = d > draft.arrival && d < draft.departure;
    grid += actions(
      'date-' + d,
      dateAt(d).getUTCDate(),
      end ? 'bound' : between ? 'between' : '',
      `aria-label="${dateText(d)}" ${active(end)} ${block(limit)} tabindex="${d === focusedDay ? 0 : -1}" data-date="${iso(d)}"`,
    );
  }
  grid += '</div>';
  return `<p class="hint">${t.datesHint}</p>
    <div class="pick">
      ${['arrival', 'departure'].map((id, i) => actions('set-' + id, `<small>${i ? t.checkOut : t.checkIn}</small>${dateText(draft[id])}`, '', active(editing === id))).join('')}
    </div>
    <div class="switch-month">
      ${iconButton('previous', icon('arrow', 'reverse'), t.previous, block(month <= monthStart(first)))}
      <strong aria-live="polite">${format(month, { month: 'long', year: 'numeric' })}</strong>
      ${iconButton('following', icon('arrow'), t.following, block(following > last))}
    </div>
    ${grid}
    <div class="stepper">
      <div><strong>${t.guests}</strong><small>${t.nightCount(draft.departure - draft.arrival)}</small></div>
      ${iconButton('minus', icon('minus'), t.guests + ' −', block(draft.guests === 1))}
      <b aria-live="polite">${draft.guests}</b>
      ${iconButton('plus', icon('plus'), t.guests + ' +', block(draft.guests === 4))}
    </div>
    ${actionButton('apply', back === 'home' ? t.done : t.check)}`;
}

function roomList() {
  const results = rooms.map((room, i) => {
    const reason = availability(i, stay, now);
    const description = reason === 'capacity' ? t.capacityError : t.sold;
    const total = price((stay.departure - stay.arrival) * room.rate);
    return actions(
      'room-' + i,
      `<img src="media/${room.key}.webp" alt=""><span><strong>${t.names[i]}</strong>
      <small>${room.size} <span class="unit">${t.size}</span> · ${t.capacity} ${t.party(room.capacity)}</small>
      ${reason === 'open' ? total : description}</span>${reason === 'open' ? arrow : ''}`,
      'result',
      block(reason !== 'open'),
    );
  });
  return `${staySummary()}${results.join('')}
    ${rooms.every((_, i) => availability(i, stay, now) !== 'open') ? '<p role="status">' + t.unavailable + '</p>' : ''}
    <p class="hint">${t.demo}</p>`;
}

function staySummary(finished = false) {
  return `<div class="summary">
    <strong><bdi>${dateText(stay.arrival)}</bdi> – <bdi>${dateText(stay.departure)}</bdi></strong>
    <p>${t.nightCount(stay.departure - stay.arrival)} · ${t.party(stay.guests)}</p>
    ${finished ? '' : linkButton('edit', t.edit)}
  </div>`;
}

function totalLines() {
  const q = quote(stay, now);
  const lines = [[`${t.nightCount(q.nights)} × ${price(rooms[stay.room].rate)}`, q.lodging]];
  q.added.forEach((value, i) => {
    if (value) lines.push([t.extras[i], value]);
  });
  return `<dl>${lines.map(([name, value]) => `<div><dt>${name}</dt><dd>${price(value)}</dd></div>`).join('')}
    <div class="total"><dt>${t.total}</dt><dd>${price(q.total)}</dd></div></dl>`;
}

function review(finished) {
  return `${finished ? `<p class="hint">${t.message}</p>` : ''}
    <div class="result booked"><img alt="" src="media/${rooms[stay.room].key}.webp"><strong>${t.names[stay.room]}</strong></div>
    ${staySummary(finished)}
    ${
      finished
        ? ''
        : `<fieldset><legend>${t.extraPrompt}</legend>
    ${t.extras
      .map(
        (
          name,
          i,
        ) => `<label class="extra"><input type="checkbox" data-extra="${i}" ${stay.extras[i] ? 'checked' : ''}>
    <span>${name}<small>${t.about[i]}</small></span>${price(supplements[i])}</label>`,
      )
      .join('')}</fieldset>`
    }
    <div id="total" aria-live="polite">${totalLines()}</div>
    ${
      finished
        ? actionButton('print', t.print) + linkButton('restart', t.restart)
        : `<p class="hint">${t.demo}</p>${actionButton('confirm', t.confirm)}`
    }`;
}

function show(view, refocus = '') {
  const screens = {
    dates: [t.chooseDates, dateSelector],
    guests: [
      t.chooseGuests,
      () => `
      <p class="hint">${t.guestsHint}</p><div class="count">${[1, 2, 3, 4].map((n) => actions('count-' + n, n, '', active(stay.guests === n))).join('')}</div>`,
    ],
    menu: [t.menu, () => `<nav>${nav()}</nav>${actionButton('book', t.book)}`],
    results: [t.choose, roomList],
    review: [t.review, () => review(false)],
    finished: [t.success, () => review(true)],
  };
  const [title, content] = screens[view];
  const position = panel.scrollTop;
  screen = view;
  panel.innerHTML = `<div class="panel-head"><span dir="ltr">Cima Lèra</span>
     ${view === 'review' ? linkButton('results', t.back) : ''}${language()}
     ${iconButton('close', icon('close'), t.close)}</div>
    <div class="panel-body"><h2 id="panel-title" tabindex="-1">${title}</h2>${content()}</div>`;
  panel.querySelector('select').value = lang;
  if (!panel.open) panel.showModal();
  const target = refocus && panel.querySelector(`[data-act="${refocus}"]:not(:disabled)`);
  panel.scrollTop = refocus ? position : 0;
  (target || $('#panel-title')).focus({ preventScroll: true });
  if (target) target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}
function updateFields() {
  for (const key of ['arrival', 'departure', 'guests']) {
    $(`.bar [data-act="${key}"] strong`).textContent = key === 'guests' ? stay[key] : compact(stay[key]);
  }
}
function changePhoto(step) {
  const old = $('.view img');
  const fade = !matchMedia('(prefers-reduced-motion: reduce)').matches && old.complete && old.naturalWidth;
  // Keep the current frame while a new photograph downloads and decodes.
  let cover;
  if (fade) {
    cover = old.cloneNode(false);
    cover.src = old.currentSrc;
    cover.alt = '';
    cover.className = 'cover';
    $('.view').append(cover);
  }
  slide = (slide + step + photo.length) % photo.length;
  const picture = $('.view'),
    img = picture.querySelector('img');
  picture.querySelector('source').srcset = slide
    ? 'media/' + photo[slide] + '.webp'
    : 'media/lodge-small.webp';
  img.src = 'media/' + photo[slide] + '.webp';
  img.alt = t.photos[slide];
  $('.counter').textContent = '0' + (slide + 1);
  if (cover)
    img
      .decode()
      .then(() => {
        const reveal = cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 560, easing: 'ease-out' });
        return reveal.finished;
      })
      .catch(() => {})
      .finally(() => cover.remove());
}

panel.addEventListener('keydown', (event) => {
  if (!event.target.dataset.date) return;
  const direction = lang === 'ar' ? -1 : 1;
  const steps = { ArrowLeft: -direction, ArrowRight: direction, ArrowDown: 7, ArrowUp: -7 };
  if (!(event.key in steps)) return;
  event.preventDefault();
  const next = Number(event.target.dataset.act.slice(5)) + steps[event.key];
  const first = editing === 'arrival' ? now : draft.arrival + 1;
  const last = editing === 'arrival' ? lastDay - 1 : Math.min(lastDay, draft.arrival + maxNights);
  if (next < first || next > last) return;
  if (monthStart(next) !== month) {
    month = monthStart(next);
    show('dates', 'date-' + next);
  }
  panel.querySelectorAll('[data-date]').forEach((btn) => (btn.tabIndex = -1));
  const button = panel.querySelector('[data-date="' + iso(next) + '"]');
  button.tabIndex = 0;
  button.focus();
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-act]');
  if (!button) {
    if (
      event.target.closest('dialog nav a') ||
      (event.target === panel &&
        (event.clientX < panel.getBoundingClientRect().left ||
          event.clientX > panel.getBoundingClientRect().right))
    )
      panel.close();
    return;
  }
  const id = button.dataset.act;
  if (!panel.open) {
    const region = button.closest('#story') ? '#story' : '#home';
    opener = { node: button, selector: region + ' [data-act="' + id + '"]' };
  }
  const [name, param] = id.split('-');
  switch (name) {
    case 'next':
    case 'prev':
      return changePhoto(name === 'next' ? 1 : -1);
    case 'menu':
    case 'guests':
    case 'results':
      return show(name);
    case 'close':
      return panel.close();
    case 'arrival':
    case 'departure':
    case 'book':
    case 'edit':
      back = ['book', 'edit'].includes(name) ? 'results' : 'home';
      draft = { ...stay };
      editing = name === 'departure' ? 'departure' : 'arrival';
      month = monthStart(draft[editing]);
      return show('dates');
    case 'set':
      editing = param;
      month = monthStart(draft[editing]);
      return show('dates', id);
    case 'previous':
    case 'following':
      month = monthStart(month, name === 'previous' ? -1 : 1);
      return show('dates', id);
    case 'date': {
      const d = Number(param);
      if (editing === 'arrival') {
        const nights = draft.departure - draft.arrival;
        draft.arrival = d;
        draft.departure = Math.min(lastDay, d + nights);
        editing = 'departure';
        month = monthStart(d + 1);
        return show('dates', 'date-' + (month === monthStart(draft.departure) ? draft.departure : d + 1));
      }
      draft.departure = d;
      return show('dates', id);
    }
    case 'plus':
    case 'minus':
      draft.guests += name === 'plus' ? 1 : -1;
      return show('dates', draft.guests === 1 ? 'plus' : draft.guests === 4 ? 'minus' : id);
    case 'count':
      stay.guests = Number(param);
      updateFields();
      return panel.close();
    case 'apply':
      stay = draft;
      updateFields();
      return back === 'home' ? panel.close() : show('results');
    case 'search':
      return show('results');
    case 'room':
    case 'suite':
      stay.room = Number(param);
      return show(quote(stay, now) ? 'review' : 'results');
    case 'confirm':
      if (quote(stay, now)) show('finished');
      return;
    case 'print':
      return window.print();
    case 'restart':
      stay = defaultStay(now);
      updateFields();
      panel.close();
      $('#lodge').scrollIntoView();
      return;
  }
});
panel.addEventListener('change', (e) => {
  const index = e.target.dataset.extra;
  if (index !== undefined) {
    stay.extras[Number(index)] = e.target.checked;
    $('#total').innerHTML = totalLines();
  }
});
