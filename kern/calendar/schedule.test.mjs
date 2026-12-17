import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  weeks,
  services,
  isoDay,
  munichDay,
  utcStart,
  closed,
  datesForWeek,
  slots,
  calendarFile,
} from './schedule.mjs';

const day = (date) => Date.parse(date + 'T00:00:00Z') / 86400000;

test('Munich midnight advances independently of the visitor’s UTC offset', () => {
  for (const [date, instant] of [
    ['2026-03-29', '2026-03-28T23:00Z'],
    ['2026-03-30', '2026-03-29T22:00Z'],
    ['2026-10-25', '2026-10-24T22:00Z'],
    ['2026-10-26', '2026-10-25T23:00Z'],
  ]) {
    assert.equal(isoDay(munichDay(Date.parse(instant))), date);
    assert.equal(munichDay(Date.parse(instant) - 1), day(date) - 1);
  }
});

test('09:00 Munich time remains correct across both changes of clock', () => {
  for (const [date, hour] of [
    ['2026-03-27', '08'],
    ['2026-03-30', '07'],
    ['2026-10-23', '07'],
    ['2026-10-26', '08'],
  ]) {
    assert.equal(utcStart(day(date), 540).toISOString(), date + 'T' + hour + ':00:00.000Z');
  }
  assert.throws(() => utcStart(day('2026-03-29'), 150), RangeError);
});

test('exactly 42 consecutive dates, with Munich public holidays and weekends closed', () => {
  const first = day('2026-12-18');
  const window = Array.from({ length: weeks }, (_, i) => datesForWeek(first, i)).flat();
  assert.deepEqual(
    window,
    Array.from({ length: 42 }, (_, i) => first + i),
  );
  assert.throws(() => datesForWeek(first, -1), RangeError);
  assert.throws(() => datesForWeek(first, 6), RangeError);
  for (const d of [
    '2026-01-06',
    '2026-04-03',
    '2026-04-06',
    '2026-05-01',
    '2026-05-14',
    '2026-05-25',
    '2026-06-04',
    '2025-08-15',
    '2025-10-03',
    '2024-11-01',
    '2026-12-25',
    '2026-12-26',
    '2027-01-01',
    '2027-03-29',
  ]) {
    assert(closed(day(d)), d);
    assert.deepEqual(slots(day(d), 'stride'), []);
  }
  assert(!closed(day('2026-04-07')));
});

test('each visit fits inside practice hours, including shorter Fridays', () => {
  for (let date = day('2026-01-01'); date < day('2027-01-01'); date++) {
    const weekday = new Date(isoDay(date)).getUTCDay();
    for (const [type, minutes] of Object.entries(services)) {
      const starts = slots(date, type);
      if ([0, 6].includes(weekday) || closed(date)) {
        assert.equal(starts.length, 0);
        continue;
      }
      assert.equal(starts.length, weekday === 5 ? 4 : 8);
      for (const [i, start] of starts.entries()) {
        if (i > 0) assert(start >= starts[i - 1] + minutes);
        const open = (i < 4 ? 8 : 14) * 60;
        assert(start >= open && start + minutes <= open + 240);
      }
    }
  }
});

test('calendar export folds Unicode by byte, escapes punctuation and sets a private tentative event', () => {
  const when = { day: day('2026-03-30'), minute: 540, service: 'stride' };
  const now = new Date('2026-03-27T09:00Z');
  const ar = 'طلب موعد'.repeat(12);
  const data = calendarFile(when, ar, 'Check, then; confirm\nsecond line', 'Reminder', now);
  for (const line of data.split('\r\n')) assert(Buffer.byteLength(line) <= 75);
  const unwrapped = data.replaceAll('\r\n ', '');
  assert(unwrapped.includes('SUMMARY:' + ar + '\r\n'));
  assert(unwrapped.includes('DESCRIPTION:Check\\, then\\; confirm\\nsecond line'));
  for (const line of [
    'STATUS:TENTATIVE',
    'CLASS:PRIVATE',
    'TRANSP:TRANSPARENT',
    'DTSTART:20260330T070000Z',
    'DTEND:20260330T080000Z',
    'TRIGGER:-PT1H',
    'ACTION:DISPLAY',
  ])
    assert(unwrapped.includes('\r\n' + line + '\r\n'));
  assert(data.endsWith('END:VCALENDAR\r\n'));
  assert.doesNotMatch(data, /ORGANIZER|ATTENDEE|METHOD:REQUEST/);
  for (const invalid of [
    { day: day('2026-03-27') },
    { day: day('2026-05-11') },
    { minute: 745 },
    { service: 'unknown' },
  ]) {
    assert.throws(() => calendarFile({ ...when, ...invalid }, ar, '', '', now), RangeError);
  }
});
