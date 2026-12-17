// All camera coordinates are in native 1672 × 941 pixels. Bounds include
// the panels and their floor reflections. Paths exclude glazing and lamps.
const cameras = {
  front: {
    bounds: [203, 414, 1260, 527],
    wheels: [
      [846, 709, 66.5, 107, -0.014],
      [1377, 693, 49, 94, 0.01],
    ],
    panels: `M224 788 L224 654 C292 525 398 530 550 542 L614 536 Q593 515 665 506
    L674 526 650 538 C732 535 823 522 980 541 Q1022 458 1054 435
    Q1118 408 1347 523 Q1427 542 1436 577 L1438 593 Q1468 643 1441 723
    L1423 730 C1456 567 1300 514 1300 744
    L1200 743 1146 757 906 789 C965 539 744 533 753 802
    L571 800 Q434 763 292 769 L237 794 Z
    M1019 540 Q1057 452 1091 453 Q1175 458 1259 501 Q1238 537 1123 536
    L1137 521 Q1127 501 1086 502 Q1058 499 1042 523 L1049 535 1040 540 Z
    M588 706 Q620 682 649 716 L694 773 Q605 754 588 706 Z
    M238 697 Q250 686 259 697 Q269 723 240 761 Z`,
    lights: `M1421 580 L1436 578 1438 593 Q1427 592 1421 580 Z`,
  },
  profile: {
    bounds: [125, 420, 1420, 521],
    wheels: [
      [451.5, 706.5, 96, 101, 0],
      [1290.5, 706.5, 95.5, 101, 0],
    ],
    panels: `M149 661 Q302 519 638 539 L709 538 C826 466 845 432 970 435
    C1134 437 1280 471 1518 570 L1511 591 1520 599 1506 658 1521 687 1499 737 1395 758
    C1454 548 1140 510 1175 762 L1070 750 1008 760 557 785
    C648 526 267 530 342 786 L194 784 155 749 164 719 Z
    M816 508 Q908 441 1040 464 Q1121 471 1213 505 Q1090 543 840 540 L836 517 Z
    M220 695 Q241 666 286 760 Q251 759 220 695 Z`,
    lights: `M1407 590 L1508 582 1511 592 1421 594 1509 595 1512 607 1430 605 Z`,
  },
  rear: {
    bounds: [286, 403, 1161, 538],
    wheels: [
      [354, 695, 40.5, 93.5, -0.102],
      [747.5, 716, 59.7, 112.5, -0.045],
    ],
    panels: `M298 751 L298 646 Q310 519 480 542 L486 544 Q471 506 532 500
    Q551 500 556 529 L536 543 C565 547 627 458 657 445 Q710 419 757 429
    C849 438 942 511 1047 517 L1241 518 1249 511 1369 539 Q1410 539 1412 578 Q1449 640 1427 764
    L1412 752 Q1409 706 1286 720 L1059 727 Q974 729 920 769 L831 795
    C836 545 660 503 688 762 L641 749 402 767 C425 565 302 520 318 753 Z
    M556 541 Q655 438 712 445 Q777 445 838 489 Q722 542 556 541 Z
    M503 523 Q514 508 536 510 L544 528 536 539 513 537 Z`,
    lights: `M850 579 Q965 565 1366 570 L1413 573 1414 584 Q1214 578 859 585 Z`,
  },
};

// Relative response of each topcoat under the same studio lighting.
const coats = {
  silver: [1.07, 1.04, 1.0],
  onyx: [0.32, 0.32, 0.34],
  pine: [0.07, 0.69, 0.52],
  azure: [0.34, 0.88, 1.47],
};

const sources = new Map();
const latest = new WeakMap();

async function decode(view) {
  const img = new Image();
  img.src = new URL(`media/${view}.webp`, import.meta.url).href;
  await img.decode();
  const { panels, wheels, bounds, lights } = cameras[view];
  const [x, y, w, h] = bounds;
  const layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  const ctx = layer.getContext('2d', { willReadFrequently: true });
  ctx.translate(-x, -y);
  ctx.drawImage(img, 0, 0);
  const src = ctx.getImageData(0, 0, w, h);
  // Red stores panel coverage and green stores wheel coverage.
  ctx.fillStyle = 'black';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'red';
  ctx.fill(new Path2D(panels), 'evenodd');
  ctx.fillStyle = 'black';
  ctx.fill(new Path2D(lights));
  ctx.fillStyle = 'lime';
  for (const [cx, cy, rx, ry, angle] of wheels) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, angle, 0, Math.PI * 2);
    ctx.fill();
  }
  const mask = ctx.getImageData(0, 0, w, h);
  layer.width = layer.height = 0;
  const floor = (825 - y) * w * 4;
  return { img, src, mask, bounds, floor };
}

function source(view) {
  if (!sources.has(view)) {
    const pending = decode(view);
    sources.set(view, pending);
    pending.catch(() => {
      if (sources.get(view) === pending) sources.delete(view);
    });
  }
  return sources.get(view);
}

// Calibrate the brighter metal to the original exposure, with a shoulder
// for specular highlights. Work in a lookup table during interactive edits.
const silverLuma = Float32Array.from(
  { length: 1024 },
  (_, i) => 255 * (1 - Math.exp(-Math.pow(i / 140, 0.99))) * 0.87 + 0.0325 * i,
);

// Bright silver reveals compression in garnet's dark panels. Average
// nearby values with similar exposure, keeping seams and chrome sharp.
// Cache the exposure and coverage in the two free mask channels.
function silverPixel(data, mask, offsets, i, luma, d) {
  let light = luma * 2,
    ink = d * 2,
    count = 2;
  for (let n = 0; n < offsets.length; n++) {
    const j = i + offsets[n];
    const r = data[j],
      g = data[j + 1],
      b = data[j + 2];
    const value = r * 0.34 + g * 0.55 + b * 0.11;
    const weight = Math.max(0, 1 - Math.abs(value - luma) / 12);
    light += value * weight;
    ink += (r - 1.08 * g - 0.48 * Math.max(0, g - b)) * weight;
    count += weight;
  }
  const pigment = Math.max(0, Math.min(1, ink / count / 24));
  mask[i + 2] = Math.max(1, silverLuma[Math.round((light / count) * 4)]);
  mask[i + 3] = mask[i] * pigment * pigment * (3 - 2 * pigment);
}

function sample(src, mask, finish, wheel, floor) {
  const output = new ImageData(new Uint8ClampedArray(src.data), src.width, src.height);
  const o = output.data,
    m = mask.data,
    coat = coats[finish];
  const graphite = wheel === 'aero',
    silver = finish === 'silver';
  // The exposure filter samples a ring two pixels from its center.
  const stride = src.width * 8;
  const offsets = [-stride - 8, -stride, -stride + 8, -8, 8, stride - 8, stride, stride + 8];
  for (let i = 0; i < o.length; i += 4) {
    const r = o[i],
      g = o[i + 1],
      b = o[i + 2];
    if (coat && m[i]) {
      // Subtract the warm reflected light before tinting the red-channel excess.
      const d = r - 1.08 * g - 0.48 * Math.max(0, g - b);
      if (d > 0) {
        let alpha = m[i] / 255;
        if (silver) {
          if (!m[i + 2]) silverPixel(src.data, m, offsets, i, r * 0.34 + g * 0.55 + b * 0.11, d);
          const luma = m[i + 2];
          alpha = m[i + 3] / 255;
          o[i] = r + alpha * (1.04 * luma - r);
          o[i + 1] = g + alpha * (1.006 * luma - g);
          o[i + 2] = b + alpha * (0.957 * luma - b);
        } else {
          o[i] = r + alpha * d * (coat[0] - 1);
          o[i + 1] = g + alpha * d * coat[1];
          o[i + 2] = b + alpha * d * (coat[2] - 0.11);
        }
      }
    } else if (graphite && m[i + 1]) {
      // Preserve the red brake calipers behind the spokes.
      const metal = Math.min(1, Math.max(0, (2 * g - r + 26) / 24));
      const gain = 1 - ((metal * m[i + 1]) / 255) * (0.65 - 0.31 * (g / 255) ** 4);
      o[i] = r * gain;
      o[i + 1] = g * gain;
      o[i + 2] = b * gain;
    } else if (coat && i > floor && !m[i + 1] && r > 106) {
      // Adjust only the reflected red cast in the light limestone floor.
      const d = Math.max(0, r - 1.035 * g - 1.08 * (g - b)) * 0.72;
      o[i] = r + d * (coat[0] - 1);
      o[i + 1] = g + d * coat[1];
      o[i + 2] = b + d * (coat[2] - 0.11);
    }
  }
  return output;
}

// Multiple canvases can show independent builds. A late decode must never
// overwrite a more recent request for the same canvas.
export async function paint(canvas, view = 'front', finish = 'garnet', wheel = 'tour') {
  if (!Object.hasOwn(cameras, view)) throw new RangeError('Unknown exterior view');
  if (finish !== 'garnet' && !Object.hasOwn(coats, finish)) throw new RangeError('Unknown finish');
  if (!['tour', 'aero'].includes(wheel)) throw new RangeError('Unknown wheel');
  const token = {};
  latest.set(canvas, token);
  const { img, src, mask, bounds, floor } = await source(view);
  if (latest.get(canvas) !== token) return false;
  const ctx = canvas.getContext('2d');
  if (canvas.width !== img.naturalWidth) canvas.width = img.naturalWidth;
  if (canvas.height !== img.naturalHeight) canvas.height = img.naturalHeight;
  ctx.drawImage(img, 0, 0);
  if (finish !== 'garnet' || wheel !== 'tour') {
    ctx.putImageData(sample(src, mask, finish, wheel, floor), bounds[0], bounds[1]);
  }
  return true;
}
