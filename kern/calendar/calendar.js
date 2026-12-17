import { copy } from './labels.js';
import {
  services,
  weeks,
  munichDay,
  civilDate,
  isoDay,
  datesForWeek,
  slots,
  closed,
  timeText,
  calendarFile,
} from './schedule.mjs';

const paths = {
  left: 'M20 12H4m7-7-7 7 7 7',
  right: 'M4 12h16m-7-7 7 7-7 7',
  check: 'm4 12 5 5L20 6',
  watch: 'M12 5a8 8 0 1 1-.01 0M12 9v4l3 1M9 2h6m2 5 2-2',
  sun: 'M12 7a5 5 0 1 1-.01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  dawn: 'M2 17h20M6 21h12M6 17a6 6 0 1 1 12 0M3 9l2 2M8 5l1 3m7-3-1 3m6 1-2 2',
  date: 'M3 5h18v16H3zM3 10h18M8 2v5m8-5v5M7 14h2m2 0h2m2 0h2M7 17h2m2 0h2',
  clock: 'M12 3a9 9 0 1 1-.01 0ZM12 7v5l4 2',
  copy: 'M8 8h13v13H8zM5 16H3V3h13v2',
  download: 'M4 16v5h16v-5M12 16V3m-6 7 6 6 6-6',
};
const icon = (key) =>
  `<svg aria-hidden="true" class="kc-icon kc-${key}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
const num = (n) => String(n).padStart(2, '0');
const pressed = (on) => `aria-pressed="${on}"`;
const heading = (n, title) => `<h2 class="kc-tag"><span>${num(n)}</span>${title}</h2>`;
const button = (key, title, art, variant = '') =>
  `<button type="button" class="kc-cta ${variant}" data-k-action="${key}">${title}${icon(art)}</button>`;

export function mountCalendar(container, lang, service, labels, selection = {}) {
  const t = copy[lang] ?? copy.en;
  const dateFormat = (opts) => new Intl.DateTimeFormat(t.locale, { timeZone: 'UTC', ...opts });
  const weekFormat = dateFormat({ day: 'numeric', month: 'short', year: 'numeric' });
  const fullFormat = dateFormat({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const shortDay = dateFormat({ weekday: 'short' });
  const root = document.createElement('section');
  const stage = document.createElement('div');
  // Keep the live region mounted while the picker itself re-renders.
  const announcement = document.createElement('span');
  announcement.className = 'kc-announcement';
  announcement.setAttribute('aria-live', 'polite');
  announcement.setAttribute('aria-atomic', 'true');
  root.append(stage, announcement);
  root.className = 'kcal';
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.lang = lang;
  root.setAttribute('aria-label', t.range);
  container.replaceChildren(root);

  // Restore only a valid sample slot from the fragment, never from free-form input.
  let first = munichDay() + 1,
    week = 0,
    type = Object.hasOwn(services, service) ? service : 'consult';
  let day = datesForWeek(first, week).find((d) => !closed(d));
  let minute = slots(day, type)[0],
    review = false,
    disposed = false;
  if (selection.date && selection.clock) {
    for (let i = 0; i < weeks; i++) {
      const match = datesForWeek(first, i).find((d) => isoDay(d) === selection.date);
      if (match === undefined || closed(match)) continue;
      const time = slots(match, type).find((m) => timeText(m) === selection.clock);
      if (time !== undefined) {
        week = i;
        day = match;
        minute = time;
      }
      break;
    }
  }
  const q = (selector) => root.querySelector(selector);
  const date = () => fullFormat.format(civilDate(day));
  const duration = (key) => `${services[key]} ${t.min}`;
  const message = () => t.request(labels[type], date(), timeText(minute));
  function categories() {
    return `<div class="kc-types">
    ${heading(1, t.type)}
    <div class="kc-options" role="group" aria-label="${t.type}">
    ${Object.keys(services)
      .map(
        (k) => `<button type="button" data-k-service="${k}" ${pressed(k === type)}>
     <span>${labels[k]}</span><span class="kc-duration">${icon('watch')}${duration(k)}</span>
     <i>${icon('check')}</i></button>`,
      )
      .join('')}
    </div>
   </div>`;
  }
  function dates() {
    const days = datesForWeek(first, week);
    const range = weekFormat
      .formatRange(civilDate(days[0]), civilDate(days[6]))
      .replace(/\s*–\s*/, ' – ');
    const arrow = (forward) =>
      `<button type="button" class="kc-arrow" data-k-week="${forward ? 1 : -1}" aria-label="${forward ? t.next : t.prev}" ${week === (forward ? weeks - 1 : 0) ? 'disabled' : ''}>${icon(forward ? 'right' : 'left')}</button>`;
    return `<div class="kc-when">
    <div class="kc-row">${heading(2, t.day)}<span class="kc-small">${t.week} <bdi dir="ltr">${num(week + 1)} / ${num(weeks)}</bdi></span></div>
    <div class="kc-row kc-range">${arrow(false)}<strong>${range}</strong>${arrow(true)}</div>
    <div class="kc-days" role="group" aria-label="${t.day}">
    ${days
      .map((d) => {
        const civil = civilDate(d);
        const disabled = closed(d);
        const weekday = shortDay.format(civil).replace(/\.$/, '');
        return `<button type="button" data-k-day="${isoDay(d)}" data-index="${d}" ${pressed(d === day)} ${disabled ? 'disabled' : ''} aria-label="${fullFormat.format(civil)}${disabled ? ' · ' + t.closed : ''}">
        <span class="kc-small">${weekday}</span><strong>${num(civil.getUTCDate())}</strong>
      </button>`;
      })
      .join('')}
    </div></div>`;
  }
  function times() {
    const all = slots(day, type);
    const pm = minute >= 720;
    const selectors = t.period
      .map(
        (
          text,
          i,
        ) => `<button type="button" data-k-period="${i}" ${pressed(!!i === pm)} ${i && all.length === 4 ? 'disabled' : ''}>
    ${icon(i ? 'sun' : 'dawn')}${text}</button>`,
      )
      .join('');
    const options = all
      .filter((m) => m >= 720 === pm)
      .map(
        (m) =>
          `<button type="button" data-k-time="${timeText(m)}" data-index="${m}" dir="ltr" ${pressed(m === minute)} aria-label="${timeText(m)} – ${timeText(m + services[type])}">${timeText(m)}</button>`,
      )
      .join('');
    return `<div class="kc-times">
     <div class="kc-row">${heading(3, t.time)}<span class="kc-zone">${icon('clock')}${t.local}</span></div>
     <div class="kc-period" role="group" aria-label="${t.time}">${selectors}</div>
     <div class="kc-hours" role="group" aria-label="${date()}">${options}</div>
     ${all.length === 4 ? `<p class="kc-friday">${t.friday}</p>` : ''}
   </div>`;
  }
  function summary() {
    return `<aside class="kc-summary" aria-label="${t.summary}">
    <div class="kc-row kc-top"><h2 class="kc-small">${t.summary}</h2>${icon('date')}</div>
    <div class="kc-chosen">
     <p class="kc-service-name">${labels[type]}</p>
     <span class="kc-duration">${icon('watch')}${duration(type)}</span>
     <div class="kc-stamp">${date()}</div>
     <span class="kc-span" dir="ltr">${timeText(minute)}<i> – </i>${timeText(minute + services[type])}</span>
     <p class="kc-local">${t.local}</p>
    </div>
    ${review ? '' : '<p class="kc-note">' + t.note + '</p>'}
    ${review ? button('back', t.back, 'left', 'kc-outline') : button('review', t.review, 'right')}
   </aside>`;
  }
  function request() {
    return `<div class="kc-request">
     <h2 tabindex="-1">${t.title}</h2>
     <p class="kc-help">${t.help}</p>
     <p class="kc-text" tabindex="0">${message()}</p>
     <p class="kc-note">${t.note}</p>
     <div class="kc-actions">${button('copy', t.copy, 'copy')}${button('save', t.save, 'download', 'kc-outline')}</div>
     <div class="kc-row kc-outcome"><span class="kc-small">${icon('clock')}${t.reminder}</span><span role="status"></span></div>
   </div>`;
  }
  function render(focus = '', jump = false, expired = false) {
    if (focus || expired) selection.onChange?.(type, isoDay(day), timeText(minute));
    stage.innerHTML = `${expired ? `<p class="kc-refresh" role="status">${t.today}</p>` : ''}
    ${review ? '' : categories()}
    <div class="kc-panel">${review ? request() : `<div class="kc-picker">${dates()}${times()}</div>`}
    ${summary()}</div>`;
    if (!jump && focus) {
      announcement.textContent = [
        labels[type],
        date(),
        timeText(minute) + ' – ' + timeText(minute + services[type]),
        t.local,
      ].join(' · ');
    } else announcement.textContent = '';
    const target = review ? q('.kc-request h2') : focus ? q(focus) : null;
    if (target) {
      target.focus({ preventScroll: true });
      if (!jump && target.getBoundingClientRect().bottom > innerHeight)
        target.scrollIntoView({ block: 'nearest' });
    }
    if (jump) root.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function chooseDay(next) {
    day = next;
    const options = slots(day, type);
    // Preserve the time of day where possible, including on changing visit length.
    minute = options.find((m) => Math.floor(m / 60) === Math.floor(minute / 60)) ?? options[0];
  }
  function refresh() {
    const start = munichDay() + 1;
    if (first === start) return false;
    first = start;
    week = 0;
    review = false;
    chooseDay(datesForWeek(first, week).find((d) => !closed(d)));
    render(`[data-k-service="${type}"]`, true, true);
    return true;
  }
  function save() {
    const title = `${t.event} · Kern · ${labels[type]}`;
    const data = calendarFile({ day, minute, service: type }, title, t.note, t.alarm);
    const url = URL.createObjectURL(new Blob([data], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `Kern-${isoDay(day)}-${timeText(minute).replace(':', '')}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    q('.kc-outcome [role="status"]').textContent = t.downloaded;
  }
  async function toClipboard() {
    const text = q('.kc-text'),
      status = q('.kc-outcome [role="status"]');
    try {
      await navigator.clipboard.writeText(text.textContent);
      status.textContent = t.copied;
    } catch {
      if (disposed || !text.isConnected) return;
      text.focus();
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(text);
      selection?.removeAllRanges();
      selection?.addRange(range);
      status.textContent = t.manual;
    }
  }
  function click(e) {
    const el = e.target.closest('button');
    if (!el || el.disabled || refresh()) return;
    const d = el.dataset;
    if (d.kAction === 'review' || d.kAction === 'back') {
      review = d.kAction === 'review';
      render(`[data-k-service="${type}"]`, true);
      return;
    }
    if (d.kAction === 'save') return save();
    if (d.kAction === 'copy') return toClipboard();
    if (d.kService) {
      type = d.kService;
      chooseDay(day);
      render(`[data-k-service="${type}"]`);
    } else if (d.kWeek) {
      week += Number(d.kWeek);
      const days = datesForWeek(first, week);
      const next = day + Number(d.kWeek) * 7;
      chooseDay(closed(next) ? days.find((i) => !closed(i)) : next);
      const direction = week === 0 ? 1 : week === weeks - 1 ? -1 : d.kWeek;
      render(`[data-k-week="${direction}"]`);
    } else if (d.kDay) {
      chooseDay(Number(d.index));
      render(`[data-k-day="${d.kDay}"]`);
    } else if (d.kPeriod) {
      if (el.getAttribute('aria-pressed') === 'true') return;
      minute = slots(day, type)[Number(d.kPeriod) * 4];
      render(`[data-k-period="${d.kPeriod}"]`);
    } else if (d.kTime) {
      minute = Number(d.index);
      render(`[data-k-time="${d.kTime}"]`);
    }
  }
  root.addEventListener('click', click);
  render();
  return () => {
    disposed = true;
    root.removeEventListener('click', click);
    root.remove();
  };
}
