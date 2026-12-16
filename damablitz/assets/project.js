const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
const ease = t => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, t)))) / 2;

export function planning(svg) {
  const stations = [[137,173], [248,279], [355,173], [406,328]];
  svg.innerHTML = `
    <g transform="rotate(5 280 250)">
      <rect x="57" y="82" width="446" height="336" fill="#16293d" stroke="#60768b"/>
      <rect x="65" y="90" width="430" height="320" stroke="#53697c"/>
    </g>
    <g data-sheet>
      <rect x="50" y="70" width="460" height="344" fill="#102c45" stroke="#7595ad"/>
      <g stroke="#28506e" stroke-width="1">
        ${repeat(21, i => `<path d="M${70+i*21} 89v306"/>`)}
        ${repeat(16, i => `<path d="M70 ${89+i*20.4}h420"/>`)}
      </g>
      <rect x="70" y="89" width="420" height="306" stroke="#81aecb"/>
      <g stroke="#99c6df" data-measure>
        <path d="M88 115H470M98 104V133M460 104V133M271 104V133M82 130V361M76 135H97M76 356H97"/>
        <path d="M92 121l12-12M265 121l12-12M454 121l12-12M76 141l12-12M76 362l12-12" stroke-width="3"/>
        <path d="M365 361V395M416 361V395M455 361V395M365 378H490M365 361H490"/>
      </g>
      <g stroke="#c1dfec" stroke-width="5" stroke-linecap="square">
        <path data-outline d="M98 304V135H460V355H360M306 355H98V344" pathLength="1" stroke-dasharray="1"/>
        <path data-outline d="M271 135V201H306M345 201H388V135M98 240H177V295M177 332V355M460 285H374V304M374 340V355"
          stroke-width="3" pathLength="1" stroke-dasharray="1"/>
      </g>
      <g data-equipment stroke="#94bcda">
        <path d="M98 344h40a40 40 0 0 0-40-40M177 295h-37a37 37 0 0 0 37 37M360 355v-54a54 54 0 0 0-54 54"/>
        <path d="M103 169H462M136 136V300M249 135V355M355 135V284M102 279H460" stroke-dasharray="5 6" opacity=".6"/>
        ${repeat(4, i => `<g transform="translate(${stations[i].join(' ')})">
          <rect x="-24" y="-18" width="48" height="36" rx="2" fill="#204664"/>
          <path d="M-19 -12H-13V12H-19ZM13 -12H19V12H13Z"/>
          <circle r="10" fill="#122339"/>
        </g>`)}
        <path d="M163 155H252V191H163M213 258H284V300H213Z"/>
        ${repeat(9, i => `<path d="M${173+i*9} 157v31"/>`)}
        <circle cx="425" cy="169" r="20"/><circle cx="425" cy="169" r="15"/>
        <path d="M411 155l28 28M411 183l28-28"/>
      </g>
      <path data-route d="M137 173V208Q137 217 146 217H239Q248 217 248 226V279H318Q327 279 327 270V173H355V236Q355 245 364 245H419Q428 245 428 254V328H406"
        stroke="#ff791e" stroke-width="5" stroke-linecap="round" stroke-dasharray="1" pathLength="1"/>
      ${stations.map(([x, y]) => `<g transform="translate(${x} ${y})" data-pin>
        <circle r="34" fill="url(#reel-glow)" stroke="none"/>
        <circle r="8" fill="#fff3d4" stroke="#ff7514" stroke-width="4"/>
      </g>`).join('')}
      <g data-pencil>
        <path d="M0 0L-14 -36V-190H14V-36Z" transform="translate(9 5)" fill="#07101e" stroke="none" opacity=".42"/>
        <path d="M0 0L-14 -36H14Z" fill="#dbe6f1"/>
        <path d="M0 0L-5 -14H5Z" fill="#202c39" stroke="#172330"/>
        <rect x="-14" y="-168" width="28" height="132" stroke="#ffb57d" fill="url(#reel-orange)"/>
        <path d="M-8 -168V-36" stroke="#ffbf7b" stroke-width="3"/>
        <path d="M8 -168V-36" stroke="#ba460e" stroke-width="5"/>
        <rect x="-13" y="-199" width="26" height="28" rx="5" fill="#d9e7ef"/>
        <rect x="-15" y="-181" width="30" height="22" rx="2" fill="url(#reel-steel)"/>
        <path d="M-14 -176H14M-14 -163H14" stroke="#a5bdce"/>
      </g>
    </g>
    <g data-ruler>
      <rect width="302" height="42" rx="3" fill="url(#reel-steel)"/>
      ${repeat(45, i => `<path d="M${i*6+10} 0v${i%5 ? 10 : 22}"/>`)}
      <circle cx="283" cy="21" r="6" fill="#061323"/>
      <path d="M7 34H272" stroke="#72899f"/>
    </g>`;

  const sheet = svg.querySelector('[data-sheet]');
  const dimensions = svg.querySelector('[data-measure]');
  const outline = svg.querySelectorAll('[data-outline]');
  const equipment = svg.querySelector('[data-equipment]');
  const pencil = svg.querySelector('[data-pencil]');
  const ruler = svg.querySelector('[data-ruler]');
  const route = svg.querySelector('[data-route]');
  const length = route.getTotalLength();
  const pins = svg.querySelectorAll('[data-pin]');
  return time => {
    sheet.setAttribute('transform', `rotate(${-9 + ease(time / 4.75) * 5} 280 250)`);
    dimensions.style.opacity = ease((time - .2) / .6);
    outline.forEach((line, i) => { line.style.strokeDashoffset = 1 - ease((time - i * .38) / .86); });
    equipment.style.opacity = ease((time - .62) / .58);
    const progress = ease((time - 1.16) / 2.76);
    const tip = route.getPointAtLength(length * progress);
    route.style.strokeDashoffset = 1 - progress;
    const lift = .36 * (1 - ease((time - .42) / .73)) + .66 * ease((time - 3.93) / .64);
    pencil.setAttribute('transform', `translate(${tip.x + 44*lift} ${tip.y - 44*lift}) rotate(${41 - progress * 10})`);
    pencil.style.opacity = ease((time - .45) / .42);
    pins.forEach((pin, i) => { pin.style.opacity = ease((time - [1.08, 2.17, 2.84, 3.78][i]) / .23); });
    ruler.setAttribute('transform', `translate(${45 - 370*(1 - ease(time / .75))} 367) rotate(9)`);
  };
}

export function handover(svg) {
  const gear = repeat(12, i => {
    const point = (angle, radius) => {
      const radians = (angle + i * 30) * Math.PI / 180;
      return `${radius * Math.cos(radians)},${radius * Math.sin(radians)}`;
    };
    return [point(0, 60), point(5, 76), point(15, 76), point(20, 60)].join(' ') + ' ';
  });
  svg.innerHTML = `
    <g stroke="#496279" stroke-width="2">
      <path d="M88 85V42H151V85M96 85V50H143V85M432 85V59H502V295H473M439 85V67H494V287H473"/>
      <path d="M14 425H541M62 438H500M178 425V329H203V425M354 425V329H379V425" fill="url(#reel-steel)"/>
      <rect x="29" y="385" width="500" height="39" rx="19" fill="#142535"/>
      ${repeat(12, i => `<g transform="translate(${49 + 41.8*i} 404)">
        <circle r="14" fill="url(#reel-steel)"/><circle r="5" fill="#0c1521"/>
      </g>`)}
      <path data-belt d="M47 384H507A20 20 0 0 1 507 424H47A20 20 0 0 1 47 384Z" stroke="#a1b6c5" stroke-dasharray="8 8" stroke-width="4"/>
    </g>
    <rect x="38" y="76" width="432" height="270" rx="19" fill="url(#reel-steel)"/>
    <rect x="47" y="85" width="414" height="252" rx="13" stroke="#61798c"/>
    ${[59,449].map(x => [97,325].map(y => `<circle cx="${x}" cy="${y}" r="5" fill="#0e1a25"/><path d="M${x-3} ${y+3}l6 -6"/>`).join('')).join('')}
    <rect x="68" y="104" width="372" height="199" rx="5" fill="#091827" stroke="#69869d" stroke-width="3"/>
    <g stroke="#2c475c">
      ${repeat(5, i => `<path d="M85 ${133+i*23}H293"/>`)}
      ${repeat(9, i => `<path d="M${85+i*26} 133V225"/>`)}
      <path d="M309 121V283M84 244H294M326 244H421"/>
    </g>
    <path data-trend stroke="#ff8324" stroke-width="4" stroke-linecap="round"/>
    <g data-cursor stroke="none">
      <circle r="28" fill="url(#reel-glow)"/><circle r="4" fill="white"/>
    </g>
    <g transform="translate(373 185)">
      <path d="M-34 34A48 48 0 1 1 34 34" stroke="#294559" stroke-width="8"/>
      <path data-level d="M-34 34A48 48 0 1 1 34 34" stroke="#ff7614" stroke-width="8" pathLength="1" stroke-dasharray="1"/>
      ${repeat(15, i => `<path d="M0 -39V-33" transform="rotate(${-135+i*270/14})"/>`)}
      <path data-needle d="M-4 0L0 -31L4 0Z" fill="#f3f9ff"/>
      <circle r="7" fill="#ff791e"/>
    </g>
    ${repeat(3, i => `<g transform="translate(${90+i*77} 264)">
      <rect width="53" height="11" rx="5" fill="#29485e" stroke="none"/>
      <circle data-switch cy="5.5" r="10" fill="url(#reel-orange)" stroke="#ffb67c"/>
      <circle data-light cx="0" cy="55" r="6" fill="#ff851a" stroke="#ffb67c"/>
    </g>`)}
    <g data-badge>
      <polygon data-gear points="${gear}" fill="url(#reel-steel)" stroke="#94b0c1" stroke-width="2"/>
      <circle r="49" fill="#0d1d2b" stroke="#728fa3"/>
      <circle data-ring r="42" transform="rotate(-90)" stroke="#ff7514" stroke-width="4" pathLength="1" stroke-dasharray="1"/>
      <path data-check d="M-21 0L-5 16L23 -14" stroke="#ff8c35" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1"/>
    </g>`;

  const belt = svg.querySelector('[data-belt]');
  const trend = svg.querySelector('[data-trend]');
  const cursor = svg.querySelector('[data-cursor]');
  const level = svg.querySelector('[data-level]');
  const needle = svg.querySelector('[data-needle]');
  const toggles = svg.querySelectorAll('[data-switch]');
  const lights = svg.querySelectorAll('[data-light]');
  const badge = svg.querySelector('[data-badge]');
  const wheel = svg.querySelector('[data-gear]');
  const ring = svg.querySelector('[data-ring]');
  const check = svg.querySelector('[data-check]');
  return time => {
    belt.style.strokeDashoffset = -time * 78;
    const points = [];
    const width = 208 * ease(time / 1.16);
    let x, y;
    for (let i = 0; i <= 80; i++) {
      x = 85 + width * i / 80;
      const n = (x - 85) / 208 + time * .24;
      y = 181 + 20 * Math.sin(14*n) + 10 * Math.cos(30*n) + 5 * Math.sin(72*n);
      points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    trend.setAttribute('d', 'M' + points.join('L'));
    cursor.setAttribute('transform', `translate(${x} ${y})`);
    const value = ease((time - .16) / 1.6) * (.68 + .085*Math.sin(5*time));
    level.style.strokeDashoffset = 1 - value;
    needle.setAttribute('transform', `rotate(${270*value - 135})`);
    toggles.forEach((knob, i) => {
      const position = ease((time - .6 - i * .63) / .32);
      knob.setAttribute('cx', 53 * position);
      lights[i].style.opacity = .12 + .88 * position;
    });
    const rise = ease((time - 1.98) / .82);
    badge.setAttribute('transform', `translate(448 ${408 - 64*rise}) scale(${.55 + .45*rise})`);
    badge.style.opacity = rise;
    wheel.setAttribute('transform', `rotate(${-90 + 145*ease((time - 1.98) / 2.22)})`);
    ring.style.strokeDashoffset = 1 - ease((time - 2.6) / 1.03);
    check.style.strokeDashoffset = 1 - ease((time - 3.54) / .48);
  };
}
