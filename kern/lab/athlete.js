// Original vector anatomy, drawn in the local coordinate system of each bone.
const paths = new Map();
function silhouette(ctx, d, fill, line, width = 0.3) {
  let path = paths.get(d);
  if (!path) {
    path = new Path2D(d);
    paths.set(d, path);
  }
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill(path);
  }
  if (line) {
    ctx.lineWidth = width;
    ctx.strokeStyle = line;
    ctx.stroke(path);
  }
}
function gradient(ctx, left, right, colors) {
  const g = ctx.createLinearGradient(left, 0, right, 0);
  colors.forEach((value, i) => g.addColorStop(i / (colors.length - 1), value));
  return g;
}
function local(ctx, point, angle, draw) {
  ctx.save();
  ctx.translate(...point);
  ctx.rotate(angle);
  draw();
  ctx.restore();
}
const along = (a, b) => Math.atan2(a[0] - b[0], b[1] - a[1]);
const light = ['#6a706b', '#c3c5bd', '#efeee7', '#fffef8', '#d6d8cf'];
const dark = ['#292d29', '#61655c', '#8e9184', '#aeb0a2', '#686d64'];
const cloth = ['#22251f', '#404439', '#444940', '#292d29', '#161815'];
const lime = '#e1fb57';
const edge = '#fbfff06b';
const shade = '#20261f32';

function shoe(ctx, { ankle, angle }, near) {
  local(ctx, ankle, angle, () => {
    const shell = gradient(ctx, -8, 21, near ? light : dark);
    silhouette(
      ctx,
      'M-7 3 C-8 -1 -6 -4 -5 -4 L-3 -3 Q-.2 -.4 3 -4 L5 -5 C9 -2 11 .3 16 .6 Q22 .8 22 4 L19 6 L-6 7 Z',
      shell,
      edge,
      0.36,
    );
    silhouette(
      ctx,
      'M-7 3 L-6 -2 C-4 1 1 1 5 1 L10 -1 L15 1 L9 4 L-5 6Z',
      near ? '#8e9886' : '#343a32',
    );
    silhouette(ctx, 'M-6 3 Q-2 4 5 2 L11 -.5 Q2 5 -2 5 Z', near ? '#30332f' : '#979d93');
    silhouette(
      ctx,
      'M6 -2.7 l-2 1.8 M8 -1.5 l-2 1.9 M10 -.4 l-1.5 1.6',
      null,
      near ? '#878e7f' : '#444943',
      0.5,
    );
    silhouette(
      ctx,
      'M-8 3.7 Q-4 5 4 4.4 C12 4 17 4.6 21.7 2.8 Q23 4.8 20 6.6 Q18 8.5 12 8.5 L-5.8 8.5 Q-8 7.7 -8 3.7Z',
      near ? '#f8f8ed' : '#9da295',
      '#10151066',
      0.3,
    );
    silhouette(
      ctx,
      'M-7.7 5.6 Q-.5 6.8 9 5.8 T21 4.6 L19 6.7 Q9 8.9 -6 7.9 Z',
      near ? lime : '#717d57',
    );
    silhouette(ctx, 'M-5.7 8.32 L.4 8.32 M7 8.32 L14 8.32', null, '#242822', 0.42);
  });
}

function leg(ctx, side, near) {
  // Calf and Achilles tendon
  local(ctx, side.knee, along(side.knee, side.ankle), () => {
    const skin = gradient(ctx, -7, 5, near ? light : dark);
    silhouette(
      ctx,
      'M-5 -2 C-7 1 -4 5 -6 9 C-8 14 -6 19 -5 24 Q-3 32 -3.8 43 Q-1 47 3 44 C2.7 33 3.1 19 5.2 6 Q6.6 0 4.7 -2 Q1 -6 -5 -2Z',
      skin,
      edge,
    );
    silhouette(
      ctx,
      'M-5.8 9 Q-1.6 6 .8 10 Q2 13 -.2 20 Q-2 27 -2.2 33 Q-3.7 21 -5.2 18 T-5.8 9Z',
      shade,
    );
    silhouette(ctx, 'M4 4 Q2 20 2.3 35 L.8 23Z', '#fffdee4f');
    silhouette(
      ctx,
      'M-4.2 31 L2.9 31.6 L3.8 45 L-4.2 45Z',
      gradient(ctx, -4, 4, near ? ['#797f76', '#f6f6f0', '#dcded0'] : dark),
      edge,
    );
    silhouette(ctx, 'M-4 32.6 L2.9 33 M-4 33.9 L3 34.3', null, '#31362fb3', 0.55);
  });
  // Quadriceps and the fitted hem move as one above the knee.
  local(ctx, side.hip, along(side.hip, side.knee), () => {
    const skin = gradient(ctx, -9, 11, near ? light : dark);
    silhouette(
      ctx,
      'M-10 1 C-11 12 -10 19 -8.1 26 C-5.2 36 -5.1 37 -5.7 42 Q-5.7 48 2.1 49 Q6.8 49 6.1 43 C6.1 37 9.7 30 10.6 21 Q12 10 7 2Z',
      skin,
      edge,
    );
    silhouette(ctx, 'M-7 24 C-3 25 3.5 21 7 20 Q3 24 2 31 Q1 36 5 40 C-1 37 -4 32 -7 24Z', shade);
    silhouette(ctx, 'M3.1 39 Q6.7 30 8 23 Q7.7 36 3.1 39Z', '#fffef96b');
    const fabric = gradient(ctx, -11, 12, near ? cloth : ['#252824', '#30342e', '#252825']);
    silhouette(
      ctx,
      'M-11 -1 Q-11.2 -8 -3 -8 Q7 -9 10 7 Q12.3 13 11.1 23.1 Q5 25 -10 24 Q-11.4 16 -11 -1Z',
      fabric,
      '#aab19d85',
      0.3,
    );
    silhouette(
      ctx,
      'M-10 22.1 Q2 23.2 11 21.6 M.4 22.4 Q-1 10 1 2',
      null,
      near ? '#b9c0ae78' : '#b9c0ae40',
      0.34,
    );
    if (near) silhouette(ctx, 'M-2.5 20.4 L-2 14 L-1 14 L-1.6 20.4Z', lime);
  });
  shoe(ctx, side, near);
}

function torso(ctx, { hip, lean }) {
  local(ctx, hip, lean, () => {
    silhouette(
      ctx,
      'M-9.7 2 C-14 -12 -5 -14 -9 -29 Q-14 -42 -6 -51 L5 -49 Q13 -42 13 -34 C12 -28 9 -22 9 -18 Q8 -11 11 -4 L9 1Z',
      gradient(ctx, -11, 12, light),
    );
    // Technical singlet, side panel and piping.
    silhouette(
      ctx,
      'M-3 -54 Q-8 -53 -10 -49 C-14 -42 -8 -35 -9 -26 L-10.7 -13 Q-1 -10.6 10.5 -14 Q9 -24 13 -29 C15.9 -34 14 -38 11 -42 L4.7 -52Z',
      gradient(ctx, -11, 14, ['#82887e', '#dedfd6', '#fafbf1', '#f2f1e8', '#c8cac2']),
      edge,
    );
    silhouette(
      ctx,
      'M-8.4 -47 C-6 -30 3 -28 8 -34 Q2.1 -31 2 -26 L2.3 -12 L-6.5 -12.5 Q-4 -30 -8.4 -47Z',
      shade,
    );
    silhouette(
      ctx,
      'M-5 -40 C-3 -32 1 -29 7 -31 M2 -26 L1.3 -15 M-10 -15 Q0 -13 10 -16',
      null,
      '#6a706766',
      0.32,
    );
    silhouette(ctx, 'M-8 -22 L-2 -17 L-6 -18 L-.2 -14 L-10 -16Z', '#f5f7e81f');
    silhouette(
      ctx,
      'M-10.8 -10 Q-.4 -8 9 -11 L11 -1 Q11 7 5 10 Q-2 12 -10 8 Q-15 4 -10.8 -10Z',
      gradient(ctx, -12, 12, cloth),
      '#a9afa155',
    );
    silhouette(ctx, 'M-10 -8 Q2 -6.4 9.1 -9.1', null, '#e9eee094', 0.55);
  });
}

function head(ctx, { shoulder, lift, t }) {
  const ear = [shoulder[0] + 6.8, shoulder[1] - 15.8 - 0.57 * lift];
  local(ctx, ear, 0.037 * lift, () => {
    // A tied-back ponytail lags a little behind the vertical body movement.
    local(ctx, [-8, -7], 0.19 + 0.22 * Math.sin(4 * Math.PI * t - 1.3), () => {
      silhouette(
        ctx,
        'M1 1 C-3 -7 -9 -6 -14 -2 C-20 2 -22 8 -30 3 C-27 9 -21 11 -14 8 Q-9 7 -6 3 Q-4 0 0 3Z',
        gradient(ctx, -30, 1, ['#777c6f', '#41473e', '#242923']),
        '#e1e4d27a',
        0.26,
      );
      silhouette(
        ctx,
        'M-26 7 Q-21 10 -13 4 C-9 0 -6 -4 -1 0 M-21 5 Q-15 1 -11 -2',
        null,
        '#c4cab593',
        0.36,
      );
      silhouette(ctx, 'M-2.5 -2 L-3 2.8', null, lime, 1.8);
    });
    silhouette(
      ctx,
      'M-7 -2 L-4 4 Q-4 9 -11 14 C-11 17 1 18 4 14 L2 7 Q2 6 5 7 L8 7.6 Q9.9 7.7 9.5 5.4 L10 4 L9.6 3.5 L10.1 2.7 L10 2 L11.8 1.5 L9.6 -2.7 Q9.2 -10 3 -11.4 Q-6 -12 -7 -2Z',
      gradient(ctx, -7, 10, ['#6b7167', '#d3d4c9', '#f7f5e8', '#e3e5da', '#faf9ef']),
      edge,
    );
    silhouette(ctx, 'M-5.7 1 Q-1.3 3 1 4.4 L7.9 7.4 L3 7 Q1 9 3.6 13.7 L.6 14.1 L-3.1 6Z', '#605f533c');
    silhouette(ctx, 'M2.7 .5 L6.7 -1 L9 1 L6.5 4Z', '#cdcdbd65');
    silhouette(
      ctx,
      'M6.6 -2.8 L9.5 -2.3 L8.1 -2 M7 -1.4 L9 -1.7 M9.35 3.6 L8.2 3.6',
      null,
      '#44493fcb',
      0.43,
    );
    silhouette(
      ctx,
      'M-4.6 4 C-13 1 -12 -10 -3 -12.5 C2 -14 7 -12 9.3 -7 Q6 -7 4 -5 L2.4 -.5 L.1 1 L-1 4Z',
      gradient(ctx, -11, 9, ['#868d7b', '#444a3f', '#262b26']),
      '#ced4c47f',
      0.28,
    );
    silhouette(
      ctx,
      'M-9 -6 C-5 -8 0 -14 7 -9 M-9 -5 Q-1 -10 5 -9 M-8 -4 Q.6 -6.3 4 -7',
      null,
      '#f5f7db50',
      0.38,
    );
    silhouette(ctx, 'M1.5 1 Q1 -3 -1 -2 Q-2.5 -1 -1 2 Q1.6 4 1.5 1Z', '#d9d8c9');
    silhouette(ctx, 'M-.7 .7 Q-.9 -1 .3 -.6 L.4 .8', null, '#828378', 0.45);
  });
}

function arm(ctx, side, near) {
  local(ctx, side.shoulder, along(side.shoulder, side.elbow), () => {
    silhouette(
      ctx,
      'M-6 0 Q-6 -7 .3 -6.3 C8 -5 6.4 3 5.7 10 C5.8 14 6.5 17 5 22 L3.6 30.6 Q1.3 34 -3.5 32 Q-5 18 -6 15 Q-7 9 -6 0Z',
      gradient(ctx, -6, 6, near ? light : dark),
      edge,
    );
    silhouette(ctx, 'M-5.5 2 Q-3 9 2.6 7 Q-2.3 12 -1 17 L-2.3 26 C-3.4 20 -5.7 14 -5.5 2Z', shade);
    silhouette(ctx, 'M.3 -4.8 Q4.4 -3.1 4.3 2', null, '#fffff686', 0.6);
    silhouette(ctx, 'M4.7 8 Q2.3 13 2.8 21 L4.3 17 Z', '#fffffa43');
  });
  local(ctx, side.elbow, along(side.elbow, side.wrist), () => {
    silhouette(
      ctx,
      'M-3.6 -1.9 Q-.8 -6 3.5 -1.5 C6 3 3 14 2.1 25.8 L-2.4 26 Q-2.2 19 -3.9 12 Q-5 4 -3.6 -1.9Z',
      gradient(ctx, -4, 4, near ? light : dark),
      edge,
    );
    silhouette(ctx, 'M-3 2 Q-2 7 -.1 9 L-1.6 20Z', shade);
    if (near) {
      silhouette(ctx, 'M-2.7 21.5 L2.6 21.8 L2.6 24.5 L-2.7 24.3Z', '#222821');
      silhouette(ctx, 'M-.8 21.6 L.9 21.8 L1.1 24.2 L-.8 24.1Z', lime);
    }
  });
  local(ctx, side.wrist, side.handAngle, () => {
    silhouette(
      ctx,
      'M-.6 -2.3 Q3 -3 5.3 -4.2 Q8 -4.6 9.5 -3 L10.6 -1.4 L10.3 .4 Q9.9 .9 9 1.1 L8.8 2 Q7.6 2.5 6 2.1 Q4.8 4.3 1.7 3 L-.7 2.1Z',
      gradient(ctx, -1, 10, near ? light : dark),
      edge,
    );
    silhouette(
      ctx,
      'M3 -2 Q8 -2.7 8 .1 L6.1 -.3 L5.4 -1.2 M9.4 1.1 L7 .7 M8.4 2.1 L6 1.9',
      null,
      '#676e609e',
      0.35,
    );
  });
}

export function athlete(ctx, pose) {
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  arm(ctx, pose.far, false);
  leg(ctx, pose.far, false);
  head(ctx, pose);
  torso(ctx, pose);
  leg(ctx, pose.near, true);
  arm(ctx, pose.near, true);
}
