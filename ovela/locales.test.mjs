import test from 'node:test';
import assert from 'node:assert/strict';
import en from './en.js';
import de from './de.js';
import ar from './ar.js';

function structure(v) {
  if (Array.isArray(v)) return v.map(structure);
  if (typeof v === 'object')
    return Object.fromEntries(Object.entries(v).map(([k, t]) => [k, structure(t)]));
  if (typeof v === 'string') {
    assert.ok(v.trim());
    const stars = v.split('*').length - 1;
    assert.equal(stars % 2, 0, 'Each emphasis must have a closing mark');
    return 'text';
  }
  return v;
}

for (const [locale, copy] of Object.entries({ en, de, ar })) {
  test(`${locale} has complete treatments, studio captions and matching FAQ categories`, () => {
    assert.deepEqual(structure(copy), structure(en));
    assert.deepEqual(Object.keys(copy.treatments), Object.keys(copy.kinds));
    assert.equal(copy.galleryCaptions.length, 5);
    assert.equal(copy.layers.length, 3);
    assert.ok(copy.faq.every(([, , category]) => copy.categories[category]));
  });
}
