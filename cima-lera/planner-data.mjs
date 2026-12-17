import { availability, horizon, iso, quote, toDay, today } from './stay.mjs';

// The same compact format works for a copied link and private browser storage.
// Never accept rates or availability from either source.
export const encodeStay = ({ arrival, departure, guests, room, extras }) =>
  [iso(arrival), iso(departure), guests, room, ...extras.map(Number)].join('.');

export function readStay(value, now = today()) {
  if (
    typeof value !== 'string' ||
    !/^\d{4}-\d\d-\d\d\.\d{4}-\d\d-\d\d\.[1-4]\.[0-2]\.[01]\.[01]$/.test(value)
  )
    return null;
  const [start, end, guests, room, ...extras] = value.split('.');
  const stay = {
    arrival: toDay(start),
    departure: toDay(end),
    guests: Number(guests),
    room: Number(room),
    extras: extras.map((item) => item === '1'),
  };
  return quote(stay, now) && encodeStay(stay) === value ? stay : null;
}

// Offer the nearest open period of equal length, preferring later dates on a tie.
export function alternative(stay, now = today()) {
  if (availability(stay.room, stay, now) !== 'sold') return null;
  for (let shift = 1; shift < horizon; shift++) {
    for (const delta of [shift, -shift]) {
      const other = { ...stay, arrival: stay.arrival + delta, departure: stay.departure + delta };
      if (availability(other.room, other, now) === 'open') return other;
    }
  }
  return null;
}

const escapeText = (text) => text.replace(/[\\,;]/g, '\\$&').replace(/\r?\n/g, '\\n');
// Calendar lines wrap at 75 octets, without splitting multibyte characters.
function fold(text) {
  const encoder = new TextEncoder();
  let width = 0;
  let out = '';
  for (const char of text) {
    const bytes = encoder.encode(char).length;
    if (width + bytes > 75) {
      out += '\r\n ';
      width = 1;
    }
    out += char;
    width += bytes;
  }
  return out;
}

export function calendarFile(stay, title, description, url) {
  const date = (value) => iso(value).replaceAll('-', '');
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cima Lera//Stay planner//EN',
    'BEGIN:VEVENT',
    'UID:' + encodeStay(stay) + '@cima-lera.amerkallajo.github.io',
    'DTSTAMP:' + stamp,
    'DTSTART;VALUE=DATE:' + date(stay.arrival),
    'DTEND;VALUE=DATE:' + date(stay.departure),
    'STATUS:TENTATIVE',
    'TRANSP:TRANSPARENT',
    'SUMMARY:' + escapeText(title),
    'DESCRIPTION:' + escapeText(description),
    'URL:' + url,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]
    .map(fold)
    .join('\r\n');
}
