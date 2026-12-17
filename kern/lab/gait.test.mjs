import test from 'node:test';
import assert from 'node:assert/strict';
import { poseAt, stride, stops } from './gait.js';
const dt = 0.0001;
function close(a, b) {
  assert(Math.abs(a - b) < 1e-9, `${a} ≠ ${b}`);
}
function length([x, y], [X, Y]) {
  return Math.hypot(x - X, y - Y);
}
function level({ ankle, angle }) {
  return ankle[1] + 8.5 * Math.cos(angle) + (angle < 0 ? -6.2 : 17.8) * Math.sin(angle);
}
test('Both legs and arms preserve bone lengths. Feet remain at or above ground.', () => {
  for (let i = 0; i < 10000; i++) {
    const pose = poseAt(i * dt);
    for (const limb of [pose.near, pose.far]) {
      const { hip, knee, ankle, shoulder, elbow, wrist } = limb;
      close(length(hip, knee), 45);
      close(length(knee, ankle), 44);
      close(length(shoulder, elbow), 30.5);
      close(length(elbow, wrist), 25.5);
      assert(level(limb) < 1e-9);
    }
  }
});
test('Planted pivot moves at ground speed and stance ends at toe-off.', () => {
  for (let i = 0; i < 10000; i++) {
    const t = dt * i;
    const limb = poseAt(t).near;
    if (t <= stops[2]) {
      close(level(limb), 0);
      const { ankle, angle } = limb;
      close(
        ankle[0] - 8.5 * Math.sin(angle) + (angle < 0 ? -6.2 : 17.8) * (Math.cos(angle) - 1),
        24.4 - stride * t,
      );
    } else assert(level(limb) < 0);
  }
});
test('Left and right sides stay half a cycle apart. No discontinuities at wrap.', () => {
  for (let i = 0; i < 10000; i++) {
    const t = dt * i;
    const near = poseAt(t).near,
      far = poseAt(t + 0.5).far,
      next = poseAt(t + dt).near;
    for (const joint of ['ankle', 'knee', 'hip', 'shoulder', 'elbow', 'wrist']) {
      close(length(near[joint], far[joint]), 0);
      close(length(near[joint], poseAt(t + 1).near[joint]), 0);
      assert(length(near[joint], next[joint]) < 0.065);
    }
  }
});
