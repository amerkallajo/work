import { poseAt, turn, stride, wrap } from './gait.js';
import { athlete } from './athlete.js';

const accent = '#e1fb57';
const table = Array.from({ length: 240 }, (_, i) => poseAt(i / 240).near);
const line = (ctx, x, y, X, Y, color, width = 0.3) => {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(X, Y);
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
};
function circle(ctx, [x, y], r, color, stroke, width = 0.35) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, turn);
  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function traces(ctx, t, joint, width, volume, lag = 0) {
  const end = Math.round(t * 240);
  const steps = lag ? 100 : 239;
  for (let age = steps; age > 0; age -= 10) {
    const alpha = 1 - age / steps;
    ctx.beginPath();
    for (let i = age; i >= Math.max(0, age - 10); i--) {
      const p = table[(end - i + 240) % 240][joint];
      const x = p[0] - (stride * lag * i) / 240;
      if (i === age) ctx.moveTo(x, p[1]);
      else ctx.lineTo(x, p[1]);
    }
    ctx.globalAlpha = volume * (0.1 + alpha * alpha * 0.9);
    ctx.strokeStyle = accent;
    ctx.lineWidth = width * (0.37 + 0.63 * alpha);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function tracking(ctx, { shoulder, elbow, wrist, hip, knee, ankle }) {
  // Circular sector follows the knee bend and has no clinical scale.
  const a = Math.atan2(hip[1] - knee[1], hip[0] - knee[0]);
  const b = Math.atan2(ankle[1] - knee[1], ankle[0] - knee[0]);
  ctx.beginPath();
  ctx.moveTo(...knee);
  ctx.arc(knee[0], knee[1], 13.5, a, b, true);
  ctx.closePath();
  ctx.fillStyle = '#e1fb5725';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(knee[0], knee[1], 13.5, a, b, true);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 0.39;
  ctx.stroke();
  for (const [p, q] of [
    [shoulder, elbow],
    [elbow, wrist],
    [hip, knee],
    [knee, ankle],
  ]) {
    line(ctx, ...p, ...q, '#272f1db3', 0.94);
    line(ctx, ...p, ...q, accent, 0.48);
  }
  for (const p of [shoulder, elbow, wrist, hip, knee, ankle]) {
    circle(ctx, p, 2.53, '#1c2019eb', accent, 0.39);
    circle(ctx, p, 1.13, accent);
  }
}

function guides(ctx, rx, unit, pose, labels, font) {
  const label = (point, x, name) => {
    const [px, py] = point;
    const d = Math.sign(x - px);
    ctx.save();
    ctx.setLineDash([1.1, 1.35]);
    line(ctx, px + 3 * d, py, x - 4 * d, py, '#e1fb5788', 0.35);
    ctx.restore();
    circle(ctx, [x - 3 * d, py], 0.6, accent);
    ctx.font = Math.max(10, Math.min(13, unit * 4.3)) / unit + 'px ' + font;
    ctx.textAlign = d > 0 ? 'left' : 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e8eadd';
    ctx.fillText(name, x, py);
  };
  if (rx > 105) {
    const left = -rx + Math.max(34, 68 / unit);
    label(pose.near.elbow, left, labels[0]);
    label(pose.near.knee, rx - 30, labels[1]);
    label(pose.near.ankle, left, labels[2]);
  }
}

export function paint(canvas, phase, options) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width, height } = canvas;
  const unit = Math.min(height / 203, width / 172);
  const rx = width / (2 * unit),
    top = height / unit;
  const t = wrap(phase),
    pose = poseAt(t);
  ctx.save();
  ctx.clearRect(0, 0, width, height);
  ctx.translate(width * 0.5, height * 0.921);
  ctx.scale(unit, unit);
  const glow = ctx.createRadialGradient(0, -90, 10, 0, -90, 126);
  glow.addColorStop(0, '#363a3088');
  glow.addColorStop(1, '#22261e00');
  ctx.fillStyle = glow;
  ctx.fillRect(-rx, -top, 2 * rx, top * 1.2);
  // Registration lines and a treadmill ground line.
  for (let i = -Math.floor(rx / 21); i <= rx / 21; i++)
    line(ctx, i * 21, -top, i * 21, 0, '#f4ffd80e', 0.27);
  for (let j = -21; j > -top; j -= 21) line(ctx, -rx, j, rx, j, '#f4ffd80e', 0.27);
  for (let x = -84; x <= 84; x += 42)
    for (let y = -168; y < 0; y += 42) {
      line(ctx, x - 1, y, x + 1, y, '#fbffe536', 0.31);
      line(ctx, x, y - 1, x, y + 1, '#fbffe536', 0.31);
    }
  line(ctx, -rx, 0, rx, 0, '#f8f6ef63', 0.34);
  for (let n = -32; n < 49; n++) {
    const x = (n * stride) / 32 - stride * (t % 0.25);
    if (Math.abs(x) > rx) continue;
    line(ctx, x, 0, x, n % 4 === 0 ? 3.6 : 1.75, n % 4 === 0 ? '#f8f6ef75' : '#f8f6ef33', 0.35);
  }
  for (const { ankle: center } of [pose.near, pose.far]) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, (center[1] + 45) / 31));
    ctx.translate(center[0] + 5, 1.7);
    ctx.scale(1, 0.092);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 39);
    shadow.addColorStop(0, '#000b');
    shadow.addColorStop(1, '#0000');
    ctx.fillStyle = shadow;
    ctx.fillRect(-39, -39, 78, 78);
    ctx.restore();
  }

  if (options.trails) {
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    traces(ctx, t, 'ankle', 0.42, 0.53, 0.75);
    traces(ctx, t, 'ankle', 0.37, 0.37, 1.15);
    traces(ctx, t, 'ankle', 2.65, 0.17);
    traces(ctx, t, 'ankle', 0.84, 1);
    traces(ctx, t, 'knee', 0.55, 0.77);
    traces(ctx, t, 'wrist', 0.43, 0.5, 0.98);
    traces(ctx, t, 'wrist', 0.74, 0.96);
  }
  athlete(ctx, pose);
  if (options.trails) {
    if (options.paused && !options.compact)
      guides(ctx, rx, unit / options.ratio, pose, options.labels, options.font);
    tracking(ctx, pose.near);
  }
  ctx.restore();
}
