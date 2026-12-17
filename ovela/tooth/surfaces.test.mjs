import { test } from 'node:test';
import assert from 'node:assert/strict';
import { surfaces } from './anatomy.js';

test('all tooth layers stay closed, consistently wound and within WebGL index limits at both resolutions', () => {
  const layers = surfaces();
  assert.equal(layers.length, 6);
  for (const { vertices, indices } of layers) {
    const count = vertices.length / 7;
    assert.ok(count > 0 && count <= 65536);
    assert.ok(vertices.every(Number.isFinite));
    assert.ok(indices.every((id) => id < count));
    const edges = new Map();
    for (let i = 0; i < indices.length; i += 3) {
      for (let side = 0; side < 3; side++) {
        const a = indices[i + side];
        const b = indices[i + ((side + 1) % 3)];
        assert.notEqual(a, b);
        const key = Math.min(a, b) * count + Math.max(a, b);
        const direction = a < b ? 1 : -1;
        if (edges.has(key)) {
          assert.equal(edges.get(key), -direction);
          edges.set(key, 0);
        } else edges.set(key, direction);
      }
    }
    for (const side of edges.values()) assert.equal(side, 0);
    assert.equal(count - edges.size + indices.length / 3, 2);
  }
});
