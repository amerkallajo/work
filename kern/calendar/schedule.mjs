// A day is the ordinal of a civil date in Munich, not a local midnight instant.
// Whole-date arithmetic therefore never loses a day at either DST transition.
const DAY = 86400000;
export const zone = 'Europe/Berlin';
export const services = Object.freeze({ consult: 40, stride: 60, performance: 50, follow: 20 });
export const weeks = 6;
export const civilDate = (day) => new Date(day * DAY);
export const isoDay = (day) => civilDate(day).toISOString().slice(0, 10);
export const timeText = (min) =>
  [Math.floor(min / 60), min % 60].map((n) => String(n).padStart(2, '0')).join(':');

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: zone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
function civilMilliseconds(instant) {
  const parts = Object.fromEntries(clock.formatToParts(instant).map((part) => [part.type, part.value]));
  return Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
}
export const munichDay = (instant = Date.now()) => Math.floor(civilMilliseconds(instant) / DAY);

export function utcStart(day, minute) {
  if (!Number.isInteger(day) || !Number.isInteger(minute) || minute < 0 || minute >= 1440)
    throw new RangeError('Invalid time');
  const local = day * DAY + minute * 60000;
  // Resolve the UTC offset at the event itself, rather than at request time.
  let utc = local;
  for (let i = 0; i < 3; i++) {
    const correction = local - civilMilliseconds(utc);
    if (!correction) return new Date(utc);
    utc += correction;
  }
  throw new RangeError('Nonexistent Munich time');
}

// Gregorian Easter, using the Meeus/Jones/Butcher algorithm.
function easterSunday(y) {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4;
  const f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451);
  const r = h + l - 7 * m + 114;
  return Date.UTC(y, Math.floor(r / 31) - 1, (r % 31) + 1) / DAY;
}

const holidays = new Set(['01-01', '01-06', '05-01', '08-15', '10-03', '11-01', '12-25', '12-26']);
export function closed(day) {
  const date = civilDate(day);
  if ([0, 6].includes(date.getUTCDay()) || holidays.has(isoDay(day).slice(5))) return true;
  return [-2, 1, 39, 50, 60].includes(day - easterSunday(date.getUTCFullYear()));
}

export function datesForWeek(start, index) {
  if (!Number.isInteger(index) || index < 0 || index >= weeks)
    throw new RangeError('Outside six-week window');
  return Array.from({ length: 7 }, (_, i) => start + index * 7 + i);
}

export function slots(day, service) {
  if (closed(day) || !Object.hasOwn(services, service)) return [];
  const length = services[service];
  // Offer a small, deterministic sample of non-overlapping start times. A
  // session lasts four hours and the last appointment must finish in it.
  const sample = (start) =>
    [0, 1, 2, 3].map((i) => {
      const offset = (day + i * 5) % (1 + Math.floor((60 - length) / 10));
      return start + i * 60 + offset * 10;
    });
  const morning = sample(8 * 60);
  return civilDate(day).getUTCDay() === 5 ? morning : [...morning, ...sample(14 * 60)];
}

const escape = (text) => text.replace(/[\\,;]/g, '\\$&').replace(/\r\n|\n|\r/g, '\\n');
const stamp = (date) => date.toISOString().replaceAll(/[-:]/g, '').slice(0, 15) + 'Z';
function fold(text) {
  const utf8 = new TextEncoder();
  let length = 0,
    line = '';
  for (const ch of text) {
    const n = utf8.encode(ch).length;
    if (length + n > 75) {
      line += '\r\n ';
      length = 1;
    }
    line += ch;
    length += n;
  }
  return line;
}

export function calendarFile({ day, minute, service }, title, description, alarm, now = new Date()) {
  if (
    day <= munichDay(now) ||
    day > munichDay(now) + 7 * weeks ||
    !slots(day, service).includes(minute)
  ) {
    throw new RangeError('Invalid or expired appointment preference');
  }
  const start = utcStart(day, minute);
  const end = new Date(start.getTime() + services[service] * 60000);
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kern Sports Medicine//Visit planner//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${stamp(start)}-${service}@kern.amerkallajo.github.io`,
    'DTSTAMP:' + stamp(now),
    'DTSTART:' + stamp(start),
    'DTEND:' + stamp(end),
    'SUMMARY:' + escape(title),
    'DESCRIPTION:' + escape(description),
    'STATUS:TENTATIVE',
    'CLASS:PRIVATE',
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'TRIGGER:-PT1H',
    'ACTION:DISPLAY',
    'DESCRIPTION:' + escape(alarm),
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]
    .map(fold)
    .join('\r\n');
}
