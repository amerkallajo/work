import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimate } from './estimate.mjs';

test('Vantera references use the selected motor and wheel diameter', () => {
  for (const [trim, wheel, km] of [
    ['gt', 'tour', 620],
    ['gt', 'aero', 595],
    ['gts', 'tour', 540],
    ['gts', 'aero', 518],
  ]) {
    assert.equal(estimate({ trim, wheel }).km, km);
    assert.equal(estimate({ trim, wheel, charge: 50 }).km, Math.round(km / 2));
  }
});
test('Temperature and route costs combine before rounding', () => {
  assert.equal(estimate({ temperature: -15 }).km, 446);
  assert.equal(estimate({ temperature: 40 }).km, 546);
  assert.equal(estimate({ road: 'alpine', temperature: 0, charge: 80 }).km, 325);
  assert.equal(
    estimate({ trim: 'gts', wheel: 'aero', charge: 65, road: 'motorway', temperature: 30 }).km,
    266,
  );
  assert.throws(() => estimate({ road: 'winter' }), RangeError);
  assert.throws(() => estimate({ charge: 101 }), RangeError);
});
test('Every driving combination preserves the selected reference and increases with charge', () => {
  for (const trim of ['gt', 'gts'])
    for (const wheel of ['tour', 'aero'])
      for (const road of ['mixed', 'motorway', 'alpine']) {
        for (let temperature = -15; temperature <= 40; temperature++) {
          let previous = 0;
          for (let charge = 10; charge <= 100; charge += 5) {
            const { km, difference, reference } = estimate({ trim, wheel, temperature, charge, road });
            assert.ok(km > previous && km <= reference);
            assert.equal(km, reference + difference);
            previous = km;
          }
        }
      }
});
