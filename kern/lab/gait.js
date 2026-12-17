// A synthetic running gait, in drawing units. The near foot contacts the
// ground at phase zero. The other leg repeats the same motion half a cycle later.
export const turn = Math.PI * 2;
export const radians = Math.PI / 180;
const thigh = 45;
const shank = 44;
const toeOff = 0.3;
export const stops = [0, 0.13, toeOff, 0.73];
export const stride = 247;
export const wrap = (t) => t - Math.floor(t);
const blend = (t) => t * t * (3 - 2 * t);
const from = (p, angle, length) => [p[0] + Math.sin(angle) * length, p[1] + Math.cos(angle) * length];

// Contact rolls from heel through flat foot to forefoot. The contact point
// travels at ground speed, including the pivot of the sole at toe-off.
function planted(t) {
  const x = 24.4 - stride * t;
  const angle =
    radians *
    (t < 0.052 ? -10 * (1 - blend(t / 0.052)) : t < 0.155 ? 0 : 48 * blend((t - 0.155) / 0.145));
  const pivot = angle < 0 ? -6.2 : 17.8;
  const h = 8.5;
  return [
    x + pivot * (1 - Math.cos(angle)) + h * Math.sin(angle),
    -pivot * Math.sin(angle) - h * Math.cos(angle),
    angle,
  ];
}

// Periodic piecewise cubic Hermite curve for the airborne ankle.
// Entries give phase, position, shoe angle and derivatives per cycle.
const flight = [
  [toeOff, ...planted(toeOff), -stride, 0, 0],
  [0.385, -56.5, -42.5, 81 * radians, -62, -307, 3.7],
  [0.458, -56, -60.5, 87 * radians, 94, -139, -0.28],
  [0.536, -43.5, -66.9, 77 * radians, 238, 0, -2.9],
  [0.675, -2, -55, 46 * radians, 304, 123, -4.2],
  [0.79, 30, -39, 14 * radians, 217, 151, -5.35],
  [0.882, 43, -23.8, -11 * radians, 0, 169, -2.45],
  [0.944, 36.5, -14, -15 * radians, -173, 128, 0.31],
  [1, ...planted(0), -stride, 34, 0],
];
function foot(t) {
  if (t < toeOff) return planted(t);
  const i = flight.findIndex((entry) => entry[0] > t);
  const a = flight[i - 1],
    b = flight[i];
  const d = b[0] - a[0],
    u = (t - a[0]) / d;
  return [1, 2, 3].map(
    (k) => a[k] + (b[k] - a[k]) * blend(u) + d * u * (1 - u) * ((1 - u) * a[k + 3] - u * b[k + 3]),
  );
}

// The knee is the forward intersection of two circles centred on the hip
// and ankle. Neither bone changes length during stance or recovery.
function leg(t, hip) {
  const [x, y, angle] = foot(t);
  const dx = x - hip[0],
    dy = y - hip[1],
    length = Math.hypot(dx, dy);
  const along = (thigh * thigh - shank * shank + length * length) / (2 * length);
  const across = Math.sqrt(Math.max(0, thigh * thigh - along * along));
  return {
    hip,
    knee: [hip[0] + (dx * along + dy * across) / length, hip[1] + (dy * along - dx * across) / length],
    ankle: [x, y],
    angle,
  };
}

function arm(t, shoulder) {
  const swing = Math.cos(turn * (t - 0.326));
  const upper = (-17 + 53 * swing) * radians;
  const lower = upper + (95 + 7 * swing + 4 * Math.sin(turn * t)) * radians;
  const elbow = from(shoulder, upper, 30.5);
  const wrist = from(elbow, lower, 25.5);
  return { shoulder, elbow, wrist, handAngle: Math.PI / 2 - lower - 0.055 };
}

export function poseAt(phase) {
  const t = wrap(phase),
    opposite = wrap(phase + 0.5);
  const lift = Math.sin(2 * turn * t);
  const hip = [0.5 * Math.cos(2 * turn * t), -91.6 + 4.3 * lift];
  const lean = 0.173 + 0.021 * Math.cos(2 * turn * t - 0.29);
  const shoulder = [hip[0] + Math.sin(lean) * 48, hip[1] - Math.cos(lean) * 48];
  const roll = Math.cos(turn * (t - 0.326));
  return {
    hip,
    lean,
    shoulder,
    lift,
    t,
    near: { ...leg(t, hip), ...arm(t, [shoulder[0] + 3.3 * roll, shoulder[1] - 0.6 * roll]) },
    far: {
      ...leg(opposite, hip),
      ...arm(opposite, [shoulder[0] - 3.3 * roll, shoulder[1] + 0.6 * roll]),
    },
  };
}
