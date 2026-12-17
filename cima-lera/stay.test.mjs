import test from 'node:test';
import assert from 'node:assert/strict';
import { availability, defaultStay, iso, quote, rooms, toDay, valid } from './stay.mjs';
const now = toDay('2027-03-01');
const sample = { arrival: now + 6, departure: now + 7, guests: 2, room: 0, extras: [false, false] };
test('departure on a blocked date is allowed, staying that night is not', () => {
  assert.equal(availability(0, sample, now), 'open');
  const occupied = { ...sample, departure: now + 8 };
  assert.equal(availability(0, occupied, now), 'sold');
  assert.equal(quote(occupied, now), null);
  assert.equal(availability(1, occupied, now), 'open');
});
test('capacity applies to the entire party', () => {
  const group = { ...sample, guests: 4 };
  assert.deepEqual(
    rooms.map((room, i) => availability(i, group, now)),
    ['capacity', 'capacity', 'open'],
  );
});
test('rejects invalid ranges, past dates, party sizes and invalid rooms', () => {
  for (const guest of [0, 1.1, 5, NaN]) assert.ok(!valid({ ...sample, guests: guest }, now));
  for (const [start, end] of [
    [0, 0],
    [-1, 3],
    [7, 6],
    [1, 16],
    [364, 366],
    [NaN, 4],
  ]) {
    assert.ok(!valid({ ...sample, arrival: now + start, departure: now + end }, now));
  }
  assert.ok(valid({ ...sample, arrival: now + 351, departure: now + 365 }, now));
  assert.equal(quote({ ...sample, room: 3 }, now), null);
});
test('totals span DST safely, per-stay extras charged once for the group', () => {
  const stay = {
    ...sample,
    arrival: toDay('2027-03-27'),
    departure: toDay('2027-03-30'),
    extras: [true, true],
    guests: 4,
    room: 2,
  };
  assert.deepEqual(quote(stay, now), { nights: 3, lodging: 1620, added: [120, 85], total: 1825 });
  assert.equal(quote({ ...stay, extras: [false, true] }, now).total, 1705);
  assert.equal(iso(toDay('2028-02-28') + 1), '2028-02-29');
});
test('four years of date defaults lead to valid offers', () => {
  for (let n = now; n < now + 1461; n++) {
    const stay = defaultStay(n);
    for (const room of [0, 1, 2]) assert.ok(quote({ ...stay, room }, n));
  }
});
