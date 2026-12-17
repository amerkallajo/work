import test from 'node:test';
import assert from 'node:assert/strict';
import { prices, extras, change, encode, decode, parseGarage, data, total, defaults } from './car.mjs';
test('All 480 builds round-trip with the correct options, totals and ranges', () => {
  const unique = new Set();
  const cost = [
    [148000, 174000],
    [0, 1400, 1800, 2600, 2200],
    [0, 3600],
    [0, 2300, 1200],
    [1600, 2800, 1900],
  ];
  for (const [a, trim] of Object.keys(prices.trim).entries())
    for (const [b, paint] of Object.keys(prices.paint).entries())
      for (const [c, wheel] of Object.keys(prices.wheel).entries())
        for (const [d, cabin] of Object.keys(prices.cabin).entries())
          for (let mask = 0; mask < 8; mask++) {
            const options = extras.filter((_, i) => mask & (1 << i));
            const s = { trim, paint, wheel, cabin, extras: options };
            const key = encode(s);
            assert.deepEqual(decode(key), s);
            unique.add(key);
            assert.equal(
              total(s),
              cost[0][a] +
                cost[1][b] +
                cost[2][c] +
                cost[3][d] +
                cost[4].reduce((n, v, i) => n + (mask & (1 << i) ? v : 0), 0),
            );
            assert.equal(
              data(s).distance,
              [
                [620, 595],
                [540, 518],
              ][a][c],
            );
          }
  assert.equal(unique.size, 480);
});
test('Unknown values, malformed codes and corrupt or oversized storage', () => {
  const original = defaults();
  const s = change(change(original, 'extras', 'sound'), 'extras', 'winter');
  assert.equal(encode(s), 'GT-111-110');
  assert.equal(encode(change(s, 'extras', 'sound')), 'GT-111-100');
  assert.deepEqual(original, defaults());
  for (const key of [
    'GT-110-100',
    'GTS-222-200',
    '__proto__',
    'GT-111-1111',
    'GT-123-111#x',
    'GT-124-100',
  ])
    assert.equal(decode(key), null);
  assert.throws(() => change(original, 'trim', 'constructor'));
  assert.deepEqual(parseGarage('{'), []);
  assert.deepEqual(
    parseGarage('["GT-111-000",null,"gt-111-000","GT-111-000","GT-111-100","GT-111-010","GT-111-001"]'),
    ['GT-111-000', 'GT-111-100', 'GT-111-010'],
  );
});
test('All localized keys match the English catalogue', async () => {
  const shape = (obj) =>
    typeof obj === 'string'
      ? (assert.ok(obj.trim()), true)
      : Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, shape(v)]));
  const en = shape((await import('./en.js')).default);
  for (const locale of ['de', 'ar'])
    assert.deepEqual(shape((await import(`./${locale}.js`)).default), en);
});
