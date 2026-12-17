// A layered Alpine print. Subdivide the ridge lines with the same seed at every size.
const ridges = {
  far: [
    [0, 312],
    [72, 251],
    [105, 270],
    [165, 237],
    [195, 255],
    [234, 236],
    [245, 254],
    [275, 241],
    [312, 266],
    [380, 227],
    [412, 215],
    [438, 192],
    [475, 219],
    [490, 214],
    [516, 191],
    [531, 201],
    [565, 172],
    [584, 188],
    [604, 181],
    [617, 197],
    [654, 177],
    [688, 195],
    [730, 107],
    [773, 132],
    [854, 94],
    [910, 121],
    [975, 81],
  ],
  west: [
    [-5, 250],
    [58, 274],
    [113, 254],
    [179, 306],
    [217, 276],
    [271, 290],
    [298, 255],
    [343, 235],
    [364, 219],
    [386, 232],
    [398, 225],
    [458, 277],
    [484, 304],
    [532, 337],
    [564, 351],
    [620, 388],
  ],
  east: [
    [269, 394],
    [375, 325],
    [459, 296],
    [493, 265],
    [510, 267],
    [535, 241],
    [602, 208],
    [622, 185],
    [645, 205],
    [673, 162],
    [691, 175],
    [707, 138],
    [717, 147],
    [737, 112],
    [751, 121],
    [779, 69],
    [796, 87],
    [799, 107],
    [821, 125],
    [838, 162],
    [870, 125],
    [879, 144],
    [899, 164],
    [951, 138],
    [968, 153],
  ],
};
const lights = [
  [
    [779, 69],
    [751, 121],
    [737, 112],
    [715, 149],
    [704, 176],
    [666, 216],
    [636, 269],
    [697, 212],
    [722, 203],
    [750, 159],
    [777, 120],
    [762, 159],
    [773, 154],
    [758, 206],
    [789, 139],
    [792, 112],
  ],
  [
    [738, 127],
    [726, 168],
    [707, 181],
    [694, 198],
    [670, 209],
    [651, 235],
    [665, 200],
    [686, 172],
    [704, 168],
    [708, 142],
    [718, 151],
  ],
  [
    [672, 163],
    [646, 205],
    [626, 225],
    [602, 274],
    [631, 238],
    [660, 206],
  ],
  [
    [622, 186],
    [600, 211],
    [574, 219],
    [524, 253],
    [552, 248],
    [598, 227],
    [592, 241],
    [629, 212],
  ],
  [
    [861, 145],
    [835, 177],
    [804, 205],
    [772, 262],
    [823, 213],
    [839, 196],
    [866, 172],
    [869, 127],
  ],
  [
    [954, 138],
    [907, 161],
    [891, 199],
    [924, 171],
  ],
  [
    [801, 116],
    [817, 169],
    [805, 190],
    [810, 224],
    [825, 188],
    [824, 147],
  ],
  [
    [364, 219],
    [355, 244],
    [342, 255],
    [341, 271],
    [361, 254],
    [369, 256],
    [386, 289],
    [397, 282],
    [428, 295],
    [390, 250],
  ],
  [
    [396, 226],
    [403, 246],
    [431, 266],
    [438, 258],
  ],
  [
    [304, 257],
    [303, 268],
    [320, 285],
    [333, 289],
    [318, 269],
  ],
];
const striations = [
  [
    [779, 80],
    [767, 125],
    [736, 145],
    [705, 204],
    [744, 161],
    [772, 142],
    [784, 112],
  ],
  [
    [753, 121],
    [734, 142],
    [708, 159],
    [725, 159],
  ],
  [
    [777, 98],
    [748, 171],
    [713, 195],
    [695, 227],
    [728, 197],
    [753, 195],
    [750, 208],
    [773, 170],
  ],
  [
    [795, 114],
    [790, 164],
    [755, 215],
    [804, 168],
    [798, 144],
  ],
  [
    [866, 140],
    [849, 188],
    [833, 199],
    [854, 189],
  ],
  [
    [618, 198],
    [605, 218],
    [567, 245],
    [600, 213],
  ],
  [
    [363, 227],
    [367, 248],
    [392, 266],
    [378, 245],
  ],
];
function randomStream() {
  let seed = 57642;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}
const n = (x) => Math.round(x * 10) / 10;
const point = ([x, y]) => n(x) + ' ' + n(y);

function scenery() {
  const random = randomStream();
  function line(nodes, rough = 0.14, limit = 4) {
    const stops = [];
    function divide(a, b, depth) {
      const dx = b[0] - a[0],
        dy = b[1] - a[1];
      if (depth > 6 || Math.hypot(dx, dy) < limit) {
        stops.push(a);
        return;
      }
      const m = (random() - 0.5) * rough * 2;
      const mid = [a[0] + dx / 2 + dy * m, a[1] + dy / 2 + dx * m];
      divide(a, mid, depth + 1);
      divide(mid, b, depth + 1);
    }
    for (let i = 1; i < nodes.length; i++) divide(nodes[i - 1], nodes[i], 0);
    return (
      'M' +
      stops
        .concat([nodes.at(-1)])
        .map(point)
        .join('L')
    );
  }
  const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const faces = (faces, color) =>
    shape(faces.map((nodes) => line([...nodes, nodes[0]], 0.14, 3) + 'Z').join(' '), color);
  const mountain = (coords, color) =>
    shape(line(coords, 0.09, 3) + ` L${coords.at(-1)[0]} 461 H${coords[0][0]}Z`, color);
  // Each visible tree line follows the slope of a different ridge.
  function forest(coords, color, height, step) {
    let trees = '',
      i = 0;
    for (let x = 0; x < 963; x += step * (0.5 + random())) {
      while (i + 2 < coords.length && x > coords[i + 1][0]) i++;
      const [a, b] = coords[i],
        [c, d] = coords[i + 1];
      const y = b + ((x - a) * (d - b)) / (c - a) + random() * 2;
      const h = height * (0.18 + random() ** 1.25);
      if (h < 9) trees += `M${n(x)} ${n(y - h)}l${n(h * 0.27)} ${n(h + 4)}h-${n(h * 0.54)}Z`;
      else
        trees += `M${n(x)} ${n(y - h)}l${n(0.13 * h)} ${n(0.5 * h)}h-${n(0.08 * h)}l${n(0.14 * h)} ${n(0.33 * h)}h-${n(0.1 * h)}l${n(0.14 * h)} ${n(0.17 * h + 4)}h-${n(0.46 * h)}l${n(0.14 * h)} -${n(0.17 * h + 4)}h-${n(0.1 * h)}l${n(0.14 * h)} -${n(0.33 * h)}h-${n(0.08 * h)}Z`;
    }
    return shape(line(coords, 0.018, 8) + 'V570 H0Z' + trees, color);
  }
  const streaks = Array.from({ length: 156 }, () => {
    const x = random() * 530 + 90;
    return `M${n(x)} ${n(random() * 59 + 358)}h${n(random() * 45 + 1)}`;
  }).join(' ');
  // The ink furrows radiate from the flanks rather than in a uniform screen.
  const grooves = Array.from({ length: 60 }, () => {
    const x = 665 + random() * 260,
      y = 136 + Math.abs(x - 790) * 0.8 + random() * 93;
    const dx = x < 790 ? -1 : 1;
    return line(
      [
        [x, y],
        [x + dx * 18, y + 28],
        [x + dx * (10 + random() * 39), y + 51],
        [x + dx * 66, y + 84],
      ],
      0.175,
      7,
    );
  }).join(' ');
  return `<defs>
 <linearGradient id="vt-sky" x2="0" y2="1">
 <stop stop-color="#292c2b"/><stop offset=".24" stop-color="#434443"/>
 <stop offset=".51" stop-color="#927c68"/><stop offset=".68" stop-color="#d6af84"/></linearGradient>
 <radialGradient id="vt-glow"><stop stop-color="#edbb82" stop-opacity=".85"/><stop offset="1" stop-color="#df9760" stop-opacity="0"/></radialGradient>
 <linearGradient id="vt-east" x2=".2" y2="1">
 <stop stop-color="#44443d"/><stop offset=".23" stop-color="#716a58"/><stop offset=".68" stop-color="#b39a79"/><stop offset=".92" stop-color="#c1a684"/></linearGradient>
 <linearGradient id="vt-west" x2=".6" y2="1"><stop stop-color="#59574d"/><stop offset="1" stop-color="#bf9a76"/></linearGradient>
 <linearGradient id="vt-water" x2="1" y2=".1"><stop stop-color="#746f5a"/><stop offset=".52" stop-color="#d3b48e"/><stop offset="1" stop-color="#7f7a6b"/></linearGradient>
 <linearGradient id="vt-ground" x2="0" y2="1"><stop stop-color="#343732"/><stop offset="1" stop-color="#1b1d1b"/></linearGradient>
 <linearGradient id="vt-stone" x2=".2" y2="1"><stop stop-color="#fff5da"/><stop offset="1" stop-color="#d5aa80"/></linearGradient>
 <radialGradient id="vt-shade" cx="0" cy=".5" r=".55"><stop stop-color="#1c1e1e" stop-opacity=".94"/><stop offset=".44" stop-color="#1c1e1e" stop-opacity=".65"/><stop offset="1" stop-color="#262826" stop-opacity="0"/></radialGradient>
 <clipPath id="vt-crags"><path d="${line(ridges.east, 0.025)}V332H269Z"/></clipPath>
 </defs>
 <rect width="960" height="570" fill="url(#vt-sky)"/>
 <g class="vtr-sun"><circle cx="605" cy="170" r="318" fill="url(#vt-glow)"/>
 <circle cx="605" cy="170" r="77" fill="#f3d9ac"/></g>
 <path stroke="#ebd5b3" stroke-width="1" opacity=".46" d="M383 159h110m-60 5h130m75-24h108m-42-5h110M523 129h80m67-34h79M356 187h126m-50 6h136"/>
 ${mountain(ridges.far, '#ae906f')}
 ${mountain(ridges.west, 'url(#vt-west)')}
 ${mountain(ridges.east, 'url(#vt-east)')}
 <g clip-path="url(#vt-crags)">
 <path d="${grooves}" stroke="#342e22" stroke-width="2.2" fill="none" opacity=".23"/>
 </g>
 ${faces(lights, 'url(#vt-stone)')}
 ${faces(striations, '#958369')}
 ${mountain(
   [
     [-10, 258],
     [61, 281],
     [130, 265],
     [228, 319],
     [293, 289],
     [383, 326],
     [445, 338],
     [468, 366],
   ],
   '#7d705c',
 )}
 ${mountain(
   [
     [389, 362],
     [500, 317],
     [555, 299],
     [601, 267],
     [633, 271],
     [692, 234],
     [711, 238],
     [742, 212],
     [802, 221],
     [840, 197],
     [898, 216],
     [969, 163],
   ],
   '#766a58',
 )}
 ${mountain(
   [
     [424, 367],
     [559, 329],
     [690, 309],
     [772, 260],
     [834, 263],
     [909, 217],
     [960, 224],
   ],
   '#5a564a',
 )}
 <rect x="0" y="357" width="960" height="90" fill="url(#vt-water)"/>
 <path d="${streaks}" stroke="#f3dbb7" fill="none" opacity=".47" stroke-width="1.2"/>
 ${forest(
   [
     [0, 268],
     [98, 308],
     [195, 309],
     [231, 323],
     [333, 350],
     [409, 373],
     [455, 381],
     [574, 383],
     [962, 326],
   ],
   '#57554a',
   8,
   3,
 )}
 ${forest(
   [
     [0, 401],
     [181, 414],
     [314, 417],
     [434, 400],
     [540, 361],
     [637, 327],
     [743, 306],
     [816, 279],
     [962, 251],
   ],
   '#41443b',
   12,
   4,
 )}
 ${forest(
   [
     [0, 321],
     [79, 347],
     [157, 354],
     [224, 382],
     [288, 392],
     [337, 417],
     [410, 420],
     [573, 377],
     [650, 369],
     [737, 338],
     [877, 324],
     [962, 271],
   ],
   '#323730',
   22,
   4,
 )}
 ${forest(
   [
     [0, 364],
     [94, 389],
     [170, 404],
     [281, 431],
     [367, 425],
     [481, 411],
     [619, 393],
     [715, 355],
     [805, 357],
     [962, 317],
   ],
   'url(#vt-ground)',
   40,
   8,
 )}
 <path fill="url(#vt-shade)" d="M0 -470H960V710H0Z"/>
 <path d="M0 433Q120 426 274 484T727 414T960 383M0 464Q91 456 264 510T744 432T960 416M0 495Q67 489 282 538T727 467T960 446M0 538Q142 541 277 566T731 504T960 494M350 584Q498 579 743 539T960 533" stroke="#847961" fill="none" opacity=".29" stroke-width="1.4"/>
 `;
}

const routes = {
  mixed: [
    140, 474, 214, 548, 337, 491, 457, 437, 573, 510, 666, 453, 729, 414, 591, 418, 749, 399, 802, 393,
    846, 399, 906, 369,
  ],
  motorway: [
    127, 497, 211, 468, 343, 471, 474, 475, 551, 483, 652, 443, 720, 416, 745, 401, 797, 394, 844, 386,
    876, 386, 906, 369,
  ],
  alpine: [
    174, 420, 438, 457, 303, 489, 145, 529, 534, 558, 613, 479, 692, 400, 480, 445, 650, 410, 710, 395,
    876, 419, 906, 369,
  ],
};
export const roadPath = (route) => 'M54 516 C' + route.join(' ');
export const coordinates = (name) => routes[name];
export function panorama() {
  return `<svg class="vtr-art" preserveAspectRatio="xMidYMax meet" viewBox="0 0 960 570" aria-hidden="true" focusable="false">
 ${scenery()}
 <g class="vtr-route">
 <path class="vtr-edge" d="${roadPath(routes.mixed)}" />
 <path class="vtr-remain" d="${roadPath(routes.mixed)}"/>
 <path class="vtr-travel" d="${roadPath(routes.mixed)}"/>
 <circle cx="54" cy="516" r="7" stroke="#f3e7d0" stroke-width="3" fill="#363630"/>
 <g class="vtr-marker">
 <circle r="23" fill="#ff5c44" opacity=".28"/>
 <circle r="11" fill="#f7edda" stroke="#271e19" stroke-width="3"/>
 <circle r="5.5" fill="#e3331a"/>
 </g>
 </g>
 </svg>`;
}
