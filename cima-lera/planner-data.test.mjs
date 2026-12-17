import test from 'node:test';
import assert from 'node:assert/strict';
import { alternative, calendarFile, encodeStay, readStay } from './planner-data.mjs';
import { iso, toDay } from './stay.mjs';

const now = toDay('2028-02-01');
const plan = {
  arrival: toDay('2028-02-28'),
  departure: toDay('2028-03-02'),
  guests: 3,
  room: 2,
  extras: [true, false],
};

test('share links preserve a leap-day stay and reject expired, impossible and stale plans', () => {
  const text = encodeStay(plan);
  assert.equal(text, '2028-02-28.2028-03-02.3.2.1.0');
  assert.deepEqual(readStay(text, now), plan);
  assert.equal(readStay(text, plan.arrival + 1), null);
  for (const value of [
    null,
    '',
    text + '.100',
    text.replace('02-28', '02-30'),
    text.replace('02-28', '02-26'),
    text.replace('.3.2.', '.3.1.'),
    text.replace('.3.2.', '.6.2.'),
    '<script>',
  ])
    assert.equal(readStay(value, now), null);
});

test('date alternatives preserve guests, duration and extras, respecting the start of the year-long window', () => {
  const busy = { ...plan, arrival: now + 24, departure: now + 27 };
  assert.equal(iso(alternative(busy, now).arrival), '2028-02-27');
  assert.equal(iso(alternative(busy, busy.arrival).arrival), '2028-02-27');
  assert.equal(
    iso(alternative({ ...busy, arrival: now + 23, departure: now + 26 }, now).arrival),
    '2028-02-23',
  );
  assert.deepEqual(alternative(busy, now), { ...busy, arrival: now + 26, departure: now + 29 });
  assert.equal(alternative({ ...busy, room: 0 }, now), null);
});

test('calendar is tentative, uses exclusive all-day departure, and preserves folded multilingual lines', () => {
  const title = 'Cima Lèra · ' + 'برنامج الإقامة '.repeat(7);
  const file = calendarFile(plan, title, 'One, two; three\nfour', 'https://example.org/');
  for (const line of file.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75);
  assert.match(file, /DTSTART;VALUE=DATE:20280228\r\nDTEND;VALUE=DATE:20280302/);
  assert.match(file, /STATUS:TENTATIVE/);
  assert.ok(file.replaceAll('\r\n ', '').includes('SUMMARY:' + title));
  assert.ok(file.includes('DESCRIPTION:One\\, two\\; three\\nfour'));
  assert.ok(file.endsWith('END:VCALENDAR\r\n'));
});
