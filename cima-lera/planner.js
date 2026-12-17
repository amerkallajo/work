import {
  availability,
  dateAt,
  defaultStay,
  horizon,
  iso,
  maxNights,
  quote,
  rooms,
  supplements,
  today,
} from './stay.mjs';
import { alternative, calendarFile, encodeStay, readStay } from './planner-data.mjs';
import { plannerCopy } from './planner-copy.js';

const storageKey = 'cima-lera:plan:v1';
const paths = {
  arrow: 'M3 12h18M14 5l7 7-7 7',
  back: 'M21 12H3m7-7-7 7 7 7',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  close: 'M5 5l14 14M19 5 5 19',
  check: 'm3 12 6 6L21 6',
  calendar: 'M3 5h18v16H3zM8 3v4M16 3v4M3 10h18M12 13v5M9.5 15.5h5',
  share: 'M9 14l6-4M11 5a5 5 0 0 1 8 8l-2 1M13 19a5 5 0 0 1-8-8l2-1',
  print: 'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM17 11h1',
};
const icon = (name) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"
  class="sp-${name}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="${paths[name]}"/></svg>`;

const button = (action, content, cls = '', attrs = '') =>
  `<button type="button" data-plan="${action}" class="${cls}" ${attrs}>${content}</button>`;
const iconButton = (action, label, glyph, disabled = false) =>
  button(action, icon(glyph), 'sp-icon', `aria-label="${label}" ${disabled ? 'disabled' : ''}`);
const primary = (action, label, glyph = 'arrow') => button(action, label + icon(glyph), 'sp-action');
const link = (action, label) => button(action, label, 'sp-link');
const pressed = (state) => `aria-pressed="${state}"`;
const monthStart = (day, offset = 0) =>
  Date.UTC(dateAt(day).getUTCFullYear(), dateAt(day).getUTCMonth() + offset, 1) / 86400000;
const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
const copyStay = (stay) => ({ ...stay, extras: [...stay.extras] });

export function setupPlanner({ lang, roomNames }) {
  const t = plannerCopy[lang];
  const locale = { en: 'en-GB', de: 'de-DE', ar: 'ar-EG-u-nu-latn' }[lang];
  const money = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  });
  const price = (n) => `<bdi>${money.format(n)}</bdi>`;
  const formatter = (options) => {
    const fmt = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options });
    return (day) => fmt.format(dateAt(day));
  };
  const date = formatter({ day: 'numeric', month: 'short', year: 'numeric' });
  const monthLabel = formatter({ month: 'long', year: 'numeric' });
  const weekday = formatter({ weekday: 'short' });
  const dates = (stay) => `<bdi>${date(stay.arrival)}</bdi> – <bdi>${date(stay.departure)}</bdi>`;
  const guests = (stay) => `${t.nights(stay.departure - stay.arrival)} · ${t.party(stay.guests)}`;

  const dialog = document.createElement('dialog');
  dialog.id = 'stay-planner';
  dialog.lang = lang;
  dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
  dialog.setAttribute('aria-labelledby', 'sp-title');
  document.body.append(dialog);
  const find = (selector) => dialog.querySelector(selector);

  let now, stay, saved, stage, month, cursor, choosingEnd, preferred;
  let warning = '',
    memoryOnly = false;
  const load = () => {
    try {
      if (!memoryOnly) saved = readStay(localStorage.getItem(storageKey), now);
    } catch {
      memoryOnly = true;
    }
    if (saved && !quote(saved, now)) saved = null;
  };
  function persist() {
    saved = copyStay(stay);
    try {
      localStorage.setItem(storageKey, encodeStay(saved));
      memoryOnly = false;
    } catch {
      memoryOnly = true;
    }
    render(3);
  }

  function openPlan({ room, extra, fallbackRoom } = {}, shared) {
    now = today();
    load();
    if (!saved && room == null) room = fallbackRoom;
    const hasRoom = Number.isInteger(room) && !!rooms[room];
    const hasExtra = Number.isInteger(extra) && !!supplements[extra];
    const imported = shared && readStay(shared, now);
    warning = shared && !imported ? t.invalid : '';
    stay = imported || (saved && !shared ? copyStay(saved) : defaultStay(now));
    preferred = hasRoom || !!imported || !!(saved && !shared);
    if (hasRoom) stay.room = room;
    if (hasExtra) stay.extras[extra] = true;
    if (imported) render(2);
    else if (saved && !hasRoom && !hasExtra && !shared) render(3);
    else showDates();
  }

  function showDates() {
    choosingEnd = false;
    cursor = stay.arrival;
    month = monthStart(cursor);
    render(0);
  }

  function range() {
    return choosingEnd
      ? [stay.arrival + 1, Math.min(stay.arrival + maxNights, now + horizon)]
      : [now, now + horizon - 1];
  }

  function calendar() {
    const [first, last] = range();
    const selections = [
      preferred && roomNames[stay.room],
      ...t.extras.filter((_, i) => stay.extras[i]),
    ].filter(Boolean);
    const offset = (dateAt(month).getUTCDay() + 6) % 7;
    const after = monthStart(month, 1);
    const rows = Math.ceil((after - month + offset) / 7);
    const days = [];
    for (let i = 0; i < 7; i++) days.push(`<span>${weekday(month - offset + i)}</span>`);
    for (let i = 0; i < rows * 7; i++) {
      const d = month - offset + i;
      if (d < month || d >= after) {
        days.push('<i></i>');
        continue;
      }
      const endpoint = d === stay.arrival || d === stay.departure;
      const inside = d > stay.arrival && d < stay.departure;
      const attrs = `data-date="${iso(d)}" aria-label="${date(d)}" ${pressed(endpoint)}
        tabindex="${d === cursor ? 0 : -1}" ${d < first || d > last ? 'disabled' : ''}
        ${d === now ? 'aria-current="date"' : ''}`;
      days.push(
        button(
          'date-' + d,
          dateAt(d).getUTCDate(),
          endpoint ? 'sp-bound' : inside ? 'sp-in' : '',
          attrs,
        ),
      );
    }
    return `${selections.length ? `<p class="sp-selection">${selections.join(' · ')}</p>` : ''}
      <div class="sp-dates">
        ${['arrival', 'departure'].map((key, i) => button(key, `<small>${t[key]}</small><bdi>${date(stay[key])}</bdi>`, '', pressed(i === Number(choosingEnd)))).join('')}
      </div>
      <div class="sp-month">
        ${iconButton('prev', t.previous, 'back', month <= monthStart(first))}
        <b aria-live="polite">${monthLabel(month)}</b>
        ${iconButton('next', t.next, 'arrow', after > last)}
      </div>
      <div class="sp-days" role="group" aria-label="${monthLabel(month)}" aria-describedby="sp-pick">${days.join('')}</div>
      <p id="sp-pick" aria-live="polite">${t.pick[Number(choosingEnd)]}</p>
      <div class="sp-guests">
        <b>${t.guests} <span>· ${t.nights(stay.departure - stay.arrival)}</span></b>${iconButton('minus', t.less, 'minus', stay.guests <= 1)}
        <b aria-live="polite">${stay.guests}</b>${iconButton('plus', t.more, 'plus', stay.guests >= 4)}
      </div>
      ${primary('search', t.check)}`;
  }

  function stayLine(edit = false) {
    return `<div class="sp-line"><strong>${dates(stay)}</strong>
      <span>${guests(stay)}</span>${edit ? link('edit', t.edit) : `<span class="sp-hours">${t.hours}</span>`}</div>`;
  }

  function suites() {
    const list = rooms
      .map((room, i) => {
        const state = availability(i, stay, now);
        const open = state === 'open';
        const image = `<img src="media/${room.key}.webp" width="112" height="101" alt="">`;
        const details = `<span><strong>${roomNames[i]}</strong>
        <span>${room.size} ${t.unit} · ${t.capacity(room.capacity)}</span>
        <span class="sp-cost">${open ? price(room.rate) + ' ' + t.rate : state === 'capacity' ? t.full : t.sold}</span></span>`;
        const control = button(
          'room-' + i,
          image + details + (open ? icon('arrow') : ''),
          'sp-room',
          open ? '' : 'disabled',
        );
        const other = state === 'sold' ? alternative({ ...stay, room: i }, now) : null;
        return `<div class="sp-option ${preferred && stay.room === i ? 'sp-pref' : ''}">${control}
        ${
          other
            ? `<div class="sp-alt"><span>${t.alternative}<br>${dates(other)}</span>
          ${link('alternative-' + i, t.tryDates)}</div>`
            : ''
        }</div>`;
      })
      .join('');
    return stayLine(true) + list + `<p class="sp-muted">${t.includes}</p>`;
  }

  function totalLines() {
    const q = quote(stay, now);
    const line = (title, cost) => `<div><dt>${title}</dt><dd>${price(cost)}</dd></div>`;
    const total = line(t.total, q.total);
    return `<dl>
      ${line(t.nights(q.nights) + ' × ' + price(rooms[stay.room].rate), q.lodging)}
      ${q.added.map((cost, i) => (cost ? line(t.extras[i], cost) : '')).join('')}
      ${total}</dl>`;
  }

  function review() {
    return `<fieldset><legend>${t.add}</legend>${t.extras
      .map(
        (title, i) =>
          `<label class="sp-extra"><input type="checkbox" data-extra="${i}" ${stay.extras[i] ? 'checked' : ''}>
        <span>${title}<small>${t.details[i]}</small></span>${price(supplements[i])}</label>`,
      )
      .join('')}</fieldset>
      <div class="sp-total" aria-live="polite">${totalLines()}</div>
      ${primary('save', saved ? t.update : t.save, 'check')}`;
  }

  function exportsPanel() {
    return `<div class="sp-total">${totalLines()}</div>
      <p class="sp-saved">${icon('check')}${memoryOnly ? t.memory : t.saved}</p>
      ${primary('calendar', t.export, 'calendar')}
      <div class="sp-tools">
        ${button('print', icon('print') + t.print)}
        ${button('copy', icon('share') + t.copy)}
      </div>
      <div id="sp-copy" role="status"></div>
      <div id="sp-edit">${link('revise', t.editPlan)}${link('reset', t.reset)}${link('remove', t.remove)}</div>`;
  }

  function summary() {
    const room = rooms[stay.room];
    return `<div class="sp-chosen"><img src="media/${room.key}.webp" width="104" height="80" alt="">
      <div><strong>${roomNames[stay.room]}</strong>
        <span>${room.size} ${t.unit} · ${t.capacity(room.capacity)}</span>
        ${stage === 2 ? link('rooms', t.room) : ''}</div></div>
      ${stayLine(stage === 2)}
      ${stage === 2 ? review() : exportsPanel()}`;
  }

  function render(next, focus) {
    const scroll = find('.sp-content')?.scrollTop || 0;
    const previousStage = stage;
    stage = next;
    const progress = t.stages
      .map(
        (item, i) =>
          `<span ${stage === i ? 'aria-current="step"' : ''} class="${stage >= i ? 'sp-active' : ''}">${item}</span>`,
      )
      .join('');
    const room = rooms[stay.room];
    const wordmark = 'Cima <em>Lèra</em>';
    const image = preferred ? room.key : stay.extras[0] ? 'journal/sauna' : 'lodge';
    dialog.innerHTML = `<div class="sp-photo" aria-hidden="true">
        <img src="media/${image}.webp" alt="">
        <span dir="ltr">${wordmark}</span><i>${preferred ? roomNames[stay.room] : ''}</i>
      </div>
      <div class="sp-content">
        <div class="sp-bar">
          ${stage === 1 || stage === 2 ? iconButton('back', t.back, 'back') : ''}
          <div class="sp-brand" dir="ltr">${wordmark}</div>
          <div class="sp-progress">${progress}</div>
          ${iconButton('close', t.close, 'close')}
        </div>
        <div class="sp-sheet">
          <h2 id="sp-title" tabindex="-1">${t.titles[memoryOnly && stage === 3 ? 2 : stage]}</h2>
          ${warning ? `<p class="sp-warning" role="alert">${warning}</p>` : ''}
          ${stage === 0 ? calendar() : stage === 1 ? suites() : summary()}
          <p class="sp-note">${t.note}</p>
        </div>
      </div>`;
    if (!dialog.open) dialog.showModal();
    const target = focus && find(`[data-plan="${focus}"]:enabled`);
    find('.sp-content').scrollTop = focus && previousStage === stage ? scroll : 0;
    const focused =
      target || (focus && stage === 0 && find('[data-date][tabindex="0"]')) || find('#sp-title');
    focused.focus({ preventScroll: true });
    if (focus) focused.scrollIntoView({ block: 'nearest' });
  }

  function shareUrl() {
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('lang', lang);
    url.searchParams.set('stay', encodeStay(stay));
    return url.href;
  }

  async function copyLink() {
    const box = find('#sp-copy');
    const url = shareUrl();
    try {
      await navigator.clipboard.writeText(url);
      box.textContent = t.copied;
    } catch {
      const input = document.createElement('input');
      input.readOnly = true;
      input.value = url;
      input.setAttribute('aria-label', t.copy);
      box.replaceChildren(input);
      input.select();
    }
  }

  function download() {
    const room = roomNames[stay.room];
    const values = t.extras.filter((_, i) => stay.extras[i]);
    const description = [
      room,
      guests(stay),
      t.hours,
      ...values,
      t.total + ' ' + money.format(quote(stay, now).total),
      t.note,
    ].join('\n');
    const ics = calendarFile(stay, t.event + ' · Cima Lèra', description, shareUrl());
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Cima-Lera-' + iso(stay.arrival) + '.ics';
    dialog.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function switchMonth(delta, focus) {
    const [first, last] = range();
    const start = monthStart(month, delta);
    const lastDay = monthStart(start, 1) - 1;
    cursor = clamp(Math.min(lastDay, start + dateAt(cursor).getUTCDate() - 1), first, last);
    month = monthStart(cursor);
    render(0, focus || 'date-' + cursor);
  }

  function chooseDate(day) {
    if (!choosingEnd) {
      const duration = stay.departure - stay.arrival;
      stay.arrival = day;
      stay.departure = Math.min(day + duration, now + horizon);
      cursor = day + 1;
    } else {
      stay.departure = day;
      cursor = day;
    }
    choosingEnd = !choosingEnd;
    cursor = clamp(cursor, ...range());
    month = monthStart(cursor);
    render(0, 'date-' + cursor);
  }

  function removePlan() {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      if (!memoryOnly) {
        find('#sp-copy').textContent = t.storageError;
        return;
      }
    }
    saved = null;
    preferred = false;
    stay = defaultStay(now);
    showDates();
  }

  dialog.addEventListener('click', (event) => {
    // Re-rendering replaces the trigger before document-level navigation runs.
    event.stopPropagation();
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
        dialog.close();
      return;
    }
    const trigger = event.target.closest('button[data-plan]');
    if (!trigger || trigger.disabled) return;
    const action = trigger.dataset.plan;
    const [name, parameter] = action.split('-');
    const index = Number(parameter);
    warning = '';
    switch (name) {
      case 'close':
        return dialog.close();
      case 'back':
        return stage === 1 ? showDates() : render(1);
      case 'arrival':
      case 'departure':
        choosingEnd = name === 'departure';
        cursor = stay[name];
        month = monthStart(cursor);
        return render(0, 'date-' + cursor);
      case 'prev':
      case 'next':
        return switchMonth(name === 'prev' ? -1 : 1, action);
      case 'date':
        return chooseDate(index);
      case 'plus':
      case 'minus':
        stay.guests = clamp(stay.guests + (name === 'plus' ? 1 : -1), 1, 4);
        return render(0, stay.guests === 1 ? 'plus' : stay.guests === 4 ? 'minus' : name);
      case 'edit':
        return showDates();
      case 'rooms':
      case 'search':
        return render(1);
      case 'alternative':
        preferred = true;
        stay = alternative({ ...stay, room: index }, now);
        return render(2);
      case 'room':
        preferred = true;
        stay.room = index;
        return render(2);
      case 'save':
        now = today();
        if (quote(stay, now)) return persist();
        preferred = false;
        stay = defaultStay(now);
        warning = t.invalid;
        return showDates();
      case 'revise':
        return render(2);
      case 'reset':
        preferred = false;
        stay = defaultStay(now);
        return showDates();
      case 'remove':
        find('#sp-edit').innerHTML =
          `<strong>${t.question}</strong>${link('cancel', t.cancel)}${link('delete', t.confirm)}`;
        return find('[data-plan="cancel"]').focus();
      case 'cancel':
        return render(3, 'remove');
      case 'delete':
        return removePlan();
      case 'calendar':
        return download();
      case 'copy':
        return copyLink();
      case 'print':
        return window.print();
    }
  });
  dialog.addEventListener('change', (event) => {
    if (event.target.matches('input[data-extra]')) {
      stay.extras[Number(event.target.dataset.extra)] = event.target.checked;
      find('.sp-total').innerHTML = totalLines();
    }
  });
  function showRoom(event) {
    const button = event.target.closest('.sp-room');
    if (!button || event.pointerType === 'touch' || !find('.sp-photo').clientWidth) return;
    const index = Number(button.dataset.plan.split('-')[1]);
    find('.sp-photo img').src = 'media/' + rooms[index].key + '.webp';
    find('.sp-photo i').textContent = roomNames[index];
  }
  dialog.addEventListener('pointerover', showRoom);
  dialog.addEventListener('focusin', showRoom);
  dialog.addEventListener('keydown', (event) => {
    if (!event.target.matches('[data-date]')) return;
    const right = lang === 'ar' ? -1 : 1;
    const offset = (dateAt(cursor).getUTCDay() + 6) % 7;
    const moves = {
      ArrowLeft: -right,
      ArrowRight: right,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -offset,
      End: 6 - offset,
    };
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      event.preventDefault();
      return switchMonth(event.key === 'PageUp' ? -1 : 1);
    }
    if (!Object.hasOwn(moves, event.key)) return;
    event.preventDefault();
    cursor = clamp(cursor + moves[event.key], ...range());
    month = monthStart(cursor);
    render(0, 'date-' + cursor);
  });

  const url = new URL(location.href);
  if (url.searchParams.has('stay')) {
    const shared = url.searchParams.get('stay') || 'invalid';
    url.searchParams.delete('stay');
    history.replaceState(history.state, '', url);
    openPlan({}, shared);
  }
  return (options) => openPlan(options);
}
