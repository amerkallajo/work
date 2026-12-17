// Original lettering in a 310 × 124 design space. The same outlines are used
// in the page heading, package, poster and downloadable vector.
export const mark =
  'M13 111L30 15Q52 10 80 10C143 10 126 70 94 74Q98 89 119 95L110 115Q73 116 62 78H55L49 111ZM59 55C81 57 94 30 63 35Z M119 111L131 47L162 44L151 111Z M134 26C136 3 172 3 167 26C164 45 131 46 134 26Z M158 111L176 12L207 7L189 111Z M196 111L214 12L245 7L227 111Z M234 83C237 32 315 28 306 78C300 125 228 128 234 83ZM263 82C262 100 276 98 278 76C280 57 266 59 263 82Z';
export const fruit = {
  orange: ['#FF6016', '#FFDA74', '#8A230B', '#FFF5CE', 'ORANGE'],
  lime: ['#B7ED36', '#E3F8AC', '#074D34', '#FFFCE4', 'LIME'],
  grapefruit: ['#FF789A', '#FFD2DA', '#85113D', '#FFF1D8', 'GRAPEFRUIT'],
};
const tau = Math.PI * 2;
const logo = new Path2D(mark);
export function paint(canvas, key, view, words, lang) {
  const [pop, paper, ink, cream, name] = fruit[key];
  const ctx = canvas.getContext('2d');
  ctx.setTransform(canvas.width / 1000, 0, 0, canvas.height / 1000, 0, 0);
  ctx.direction = 'ltr';
  // Seed the highlights so switching artboards or exporting is deterministic.
  let seed = 872;
  function rand() {
    seed = (16807 * seed) % 2147483647;
    return seed / 2147483647;
  }
  function place(x, y, angle, scale, draw) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    draw();
    ctx.restore();
  }
  function gradient(x, y, u, v, stops) {
    const g = ctx.createLinearGradient(x, y, u, v);
    for (const [offset, color] of stops) g.addColorStop(offset, color);
    return g;
  }
  function fill(color) {
    ctx.fillStyle = color;
    ctx.fill();
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function oval(x, y, a, b, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, a, b, 0, 0, tau);
    fill(color);
  }
  function word(x, y, w, color) {
    place(x - w / 2, y - w / 5, 0, w / 310, () => {
      ctx.fillStyle = color;
      ctx.fill(logo, 'evenodd');
    });
  }
  function text(str, x, y, size, color, limit = 900, rtl = false) {
    ctx.save();
    ctx.font = '700 ' + size + 'px Space, Alex, sans-serif';
    ctx.direction = rtl ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(str, x, y, limit);
    ctx.restore();
  }
  function shade(x, y, rx, ry, opacity) {
    place(x, y, 0, 1, () => {
      ctx.scale(rx, ry);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, 'rgba(61,20,0,' + opacity + ')');
      g.addColorStop(1, '#37160000');
      rect(-1, -1, 2, 2, g);
    });
  }
  function leaf(x, y, angle, size) {
    place(x, y, angle, size, () => {
      const leaf = new Path2D('M0 0 Q38 -95 167 -67 Q118 38 0 0');
      ctx.fillStyle = gradient(0, 0, 150, -30, [
        [0, '#05422b'],
        [1, '#218136'],
      ]);
      ctx.fill(leaf);
      ctx.fillStyle = '#063c2b85';
      ctx.fill(new Path2D('M0 0 Q90 -54 167 -67 Q118 38 0 0'));
      ctx.strokeStyle = '#e3f7a999';
      ctx.lineWidth = 1.6;
      ctx.stroke(new Path2D('M0 0 Q90 -54 156 -65'));
    });
  }
  function slice(x, y, r, angle, detail = true) {
    place(x, y, angle, r / 100, () => {
      oval(0, 0, 100, 100, pop);
      oval(0, 0, 91, 91, cream);
      for (let j = 0; j < 10; j++) {
        ctx.rotate(tau / 10);
        ctx.beginPath();
        ctx.moveTo(7, 3);
        ctx.arc(0, 0, 84, 0.035, 0.59);
        ctx.closePath();
        fill(
          j % 2
            ? pop
            : gradient(0, 0, 80, 40, [
                [0, pop],
                [1, paper],
              ]),
        );
        if (!detail) continue;
        for (let i = 0; i < 38; i++) {
          const a = 0.06 + rand() * 0.495,
            d = 15 + Math.sqrt(rand()) * 62;
          place(d * Math.cos(a), d * Math.sin(a), a, 1, () =>
            oval(0, 0, 2 + rand() * 4, rand() * 1.25, rand() > 0.42 ? '#ffffff50' : ink + '20'),
          );
        }
      }
      if (detail)
        oval(
          0,
          0,
          100,
          100,
          gradient(-80, -75, 60, 90, [
            [0, '#ffffff48'],
            [0.46, '#ffffff00'],
            [1, ink + '39'],
          ]),
        );
    });
  }
  function can(x, y, angle, scale) {
    place(x, y, angle, scale, () => {
      const metal = gradient(-137, 0, 137, 0, [
        [0, '#686056'],
        [0.06, '#d7cdbb'],
        [0.14, '#968e87'],
        [0.29, '#fff'],
        [0.5, '#ece8df'],
        [0.75, '#726960'],
        [0.84, '#c7c3bb'],
        [0.97, '#fff'],
        [1, '#605b57'],
      ]);
      const body = new Path2D(
        'M-137 -359 C-136 -339 -166 -326 -166 -298 L-166 300 Q-166 316 -148 337 L-139 352 Q0 366 139 352 L148 337 Q166 316 166 300 L166 -298 C166 -326 136 -339 137 -359Z',
      );
      oval(0, 351, 139, 14, metal);
      rect(-139, 348, 278, 10, metal);
      ctx.save();
      ctx.clip(body);
      rect(-166, -365, 332, 730, pop);
      rect(
        -166,
        -365,
        332,
        65,
        gradient(0, -360, 0, -300, [
          [0, '#36120091'],
          [0.43, '#fff6'],
          [1, '#fff0'],
        ]),
      );
      rect(
        -166,
        300,
        332,
        63,
        gradient(0, 300, 0, 357, [
          [0, '#0000'],
          [0.25, '#0002'],
          [0.82, '#290d0060'],
          [1, '#fff4'],
        ]),
      );
      text('S P A R K L I N G   C I T R U S', 0, -263, 13, ink, 260);
      place(0, -156, -0.15, 1, () => {
        word(0, 7, 310, ink);
        word(-2, 0, 310, cream);
      });
      // The citrus cross-section doubles as the packaging motif.
      oval(-65, 125, 179, 174, cream);
      slice(-65, 125, 169, 0.17, false);
      leaf(16, -11, 0.14, 1.05);
      leaf(17, -10, -0.49, 0.62);
      oval(70, 170, 89, 89, ink);
      text(name, 70, 163, 24, cream, 150);
      text('Nº 0' + (Object.keys(fruit).indexOf(key) + 1), 70, 193, 17, cream);
      text('330 ml   •   CITRUS SODA', 0, 321, 13, ink, 227);
      rect(
        -166,
        -360,
        332,
        721,
        gradient(-166, 0, 166, 0, [
          [0, '#330e004f'],
          [0.04, '#fff2'],
          [0.105, '#40100015'],
          [0.23, '#ffffff55'],
          [0.41, '#ffffff02'],
          [0.68, '#30100008'],
          [0.9, '#30100057'],
          [0.958, '#2110004a'],
          [1, '#fff3'],
        ]),
      );
      for (let i = 0; i < 300; i++) {
        const dx = rand() * 332 - 166,
          dy = rand() * 641 - 323,
          rad = 0.7 + Math.pow(rand(), 3) * 4;
        if (Math.abs(dx) < 123 && dy < -80 && dy > -240) continue;
        oval(dx, dy + rad * 0.46, rad, rad * 1.1, '#32110025');
        oval(
          dx,
          dy,
          rad,
          rad * 1.13,
          gradient(dx, dy - rad, dx, dy + rad, [
            [0, '#230d0022'],
            [1, '#ffffff68'],
          ]),
        );
        oval(dx - rad * 0.33, dy - rad * 0.56, rad * 0.28, rad * 0.24, '#fffa');
      }
      ctx.restore();
      rect(-141, -369, 282, 13, metal);
      oval(0, -369, 141, 7, metal);
      oval(0, -371, 133, 4, '#615644');
      oval(0, -369, 130, 3, metal);
    });
  }
  rect(0, 0, 1000, 1000, paper);
  if (view === 'pack') {
    const light = ctx.createRadialGradient(395, 400, 0, 416, 512, 500);
    light.addColorStop(0, '#fffdf69a');
    light.addColorStop(1, '#ffffff00');
    rect(0, 0, 1000, 1000, light);
    shade(515, 852, 462, 77, 0.36);
    shade(408, 844, 235, 31, 0.45);
    leaf(289, 650, -1.58, 1.32);
    leaf(274, 679, -2.16, 1.03);
    slice(266, 685, 166, -0.25);
    can(504, 486, 0.235, 1.01);
    shade(764, 857, 197, 35, 0.29);
    leaf(668, 806, -0.39, 1.69);
    leaf(685, 824, 0.27, 1.2);
    slice(668, 762, 125, -0.15);
    leaf(618, 873, 0.47, 1.04);
  } else if (view === 'poster') {
    rect(0, 0, 1000, 1000, ink);
    word(490, 199, 856, cream);
    slice(23, 810, 339, 0.28, false);
    slice(970, 527, 255, -0.43, false);
    leaf(84, 550, -0.51, 1.75);
    leaf(829, 744, 2.77, 1.1);
    can(496, 560, -0.35, 0.8);
    rect(0, 882, 1000, 118, paper);
    text(words, 500, 942, 63, ink, 900, lang === 'ar');
  } else {
    rect(0, 0, 1000, 440, ink);
    word(490, 220, 707, cream);
    [pop, paper, cream, ink].forEach((color, i) => {
      rect(250 * i, 440, 250, 242, color);
      text(color, 125 + 250 * i, 614, 36, i === 3 ? cream : '#201813');
    });
    rect(0, 682, 1000, 318, cream);
    slice(176, 842, 108, 0.1, false);
    leaf(378, 912, -0.23, 1.6);
    text('Aa', 807, 806, 139, ink);
    text('SPACE GROTESK', 807, 925, 23, ink);
  }
}
