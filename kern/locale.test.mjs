import test from 'node:test';
import assert from 'node:assert/strict';
import en from './en.js';
import de from './de.js';
import ar from './ar.js';
import { services } from './calendar/schedule.mjs';

function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]));
  assert.ok(value.trim());
  return 'text';
}
for (const [lang, copy] of Object.entries({ en, de, ar })) {
  test(
    lang + ' provides complete services, matching appointment categories and patient information',
    () => {
      assert.deepEqual(shape(copy), shape(en));
      for (const collection of [copy.services, copy.names, copy.extras])
        assert.deepEqual(Object.keys(collection).sort(), Object.keys(services).sort());
      assert.equal(copy.hero.lines.length, 2);
      assert.equal(copy.hero.sports.length, 3);
      assert.match(copy.emergency, /112/);
      assert.match(copy.questions.at(-1)[1], /116117/);
    },
  );
}
