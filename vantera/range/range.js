import { estimate } from './estimate.mjs';
import { copy } from './copy.js';
import { panorama, coordinates, roadPath } from './alpine.js';

const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon = (d) =>
  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${d}"/></svg>`;
const routes = {
  mixed: 'M4 20c0-6 16-6 16-12 0-5-7-5-7-1s7 5 7 11M6 4v6M3 7h6',
  motorway: 'M8 3 4 21M16 3l4 18M12 5v3m0 3v3m0 3v4',
  alpine: 'M1 19 10 5l5 8 3-5 5 11H1zM6 11l3 2 3-4',
};
const language = (lang) => (lang === 'ar' ? 'ar-EG-u-nu-latn' : lang);

export function mountRange(container, lang = 'en', { trim = 'gt', wheel = 'tour' } = {}) {
  const t = copy[lang] ?? copy.en;
  const state = { charge: 100, temperature: 20, road: 'mixed', wheel, trim };
  const digits = new Intl.NumberFormat(language(lang), { maximumFractionDigits: 1 });
  const percent = (value) => digits.format(value) + (lang === 'de' ? ' %' : '%');
  const degrees = (value) => (value < 0 ? '−' : '') + Math.abs(value) + (lang === 'ar' ? ' °م' : ' °C');
  const distance = (value) => `<bdi dir="ltr">${value}</bdi> ${t.unit}`;
  const root = document.createElement('section');
  root.className = 'vt-range';
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.setAttribute('aria-label', t.range);
  function slider(name, label, min, max, step) {
    return `<label class="vtr-slider">
   <span class="vtr-pair"><span>${label}</span><bdi dir="ltr" data-value="${name}" aria-hidden="true"></bdi></span>
   <input type="range" name="${name}" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${state[name]}"/>
  </label>`;
  }
  root.innerHTML = `<div class="vtr-main">
  <div class="vtr-stage">
   <div class="vtr-scene" aria-hidden="true">${panorama()}</div>
   <div class="vtr-instrument">
    <div class="vtr-caption">${t.range}</div>
    <div class="vtr-reading" aria-hidden="true"><span class="vtr-number"></span> <span>${t.unit}</span></div>
    <p class="vtr-diff"></p>
   </div>
   <output class="vtr-result" aria-live="polite"></output>
  </div>
  <div class="vtr-controls">
   <div class="vtr-pair vtr-intro">
    <h2>${t.title}</h2>
    <button type="button" class="vtr-reset">${icon('M4 10a8 8 0 1 1 1 7M4 4v6h6')}${t.reset}</button>
   </div>
   ${slider('charge', t.charge, 10, 100, 5)}
   ${slider('temperature', t.temp, -15, 40, 1)}
   <fieldset class="vtr-roads">
    <legend>${t.route}</legend>
    <div class="vtr-options">
     ${Object.keys(routes)
       .map(
         (key) =>
           `<label class="vtr-option"><input type="radio" name="road" value="${key}" ${key === 'mixed' ? 'checked' : ''}/><span>${icon(routes[key])}${t.roads[key]}</span></label>`,
       )
       .join('')}
    </div>
   </fieldset>
   <p class="vtr-disclosure">${t.disclosure}</p>
  </div>
 </div>
 <details class="vtr-explain">
  <summary>${t.model}${icon('M4 12h16M12 4v16')}</summary>
  <div class="vtr-calc">
   <dl></dl>
   <div><p>${t.note}</p><p>${t.explanation}</p></div>
  </div>
 </details>`;
  container.replaceChildren(root);
  const q = (s) => root.querySelector(s);
  const path = q('.vtr-travel'),
    marker = q('.vtr-marker');
  const roadLayers = [q('.vtr-edge'), q('.vtr-remain'), path];
  const number = q('.vtr-number'),
    charge = q('[name="charge"]'),
    temp = q('[name="temperature"]');
  const previous = { points: coordinates('mixed'), fraction: 1, km: 0 };
  let frame, priorRoad;
  function animate(result, init) {
    const start = performance.now(),
      duration = init || motion() ? 0 : priorRoad === state.road ? 200 : 530;
    const source = { ...previous };
    const target = coordinates(state.road);
    priorRoad = state.road;
    if (frame) cancelAnimationFrame(frame);
    function step(now) {
      // Advance on each input, even during a drag with an event on every frame.
      const elapsed = Math.max(0, now - start) + 12;
      const t = duration ? 1 - (1 - Math.min(1, elapsed / duration)) ** 3 : 1;
      const mix = (a, b) => a + (b - a) * t;
      if (source.points !== target) {
        previous.points = t === 1 ? target : target.map((b, i) => mix(source.points[i], b));
        const d = roadPath(previous.points);
        roadLayers.forEach((el) => el.setAttribute('d', d));
      }
      previous.fraction = mix(source.fraction, result.km / result.reference);
      previous.km = mix(source.km, result.km);
      number.textContent = String(Math.round(previous.km));
      const total = path.getTotalLength(),
        position = total * previous.fraction;
      path.style.strokeDasharray = `${position} ${total}`;
      const { x, y } = path.getPointAtLength(position);
      marker.setAttribute('transform', `translate(${x} ${y})`);
      if (t < 1) frame = requestAnimationFrame(step);
    }
    step(start);
  }
  const setSlider = (input, caption, spoken = caption) => {
    const value = Number(input.value);
    q(`[data-value="${input.name}"]`).textContent = caption;
    input.setAttribute('aria-valuetext', spoken);
    input.style.setProperty('--pos', ((value - input.min) * 100) / (input.max - input.min) + '%');
  };
  function update(init = false) {
    const result = estimate(state);
    setSlider(charge, percent(state.charge));
    setSlider(temp, degrees(state.temperature), `${state.temperature} ${t.degree}`);
    q('.vtr-diff').innerHTML =
      result.difference === 0 ? t.base : `${distance('−' + Math.abs(result.difference))} ${t.diff}`;
    q('.vtr-result').textContent = `${result.km} ${t.unit}`;
    q('.vtr-calc dl').innerHTML = [
      [t.reference, distance(result.reference)],
      [t.charge, percent(state.charge)],
      [t.thermal, percent(result.climate)],
      [t.factor, percent(result.route)],
      [t.range, distance(result.km)],
    ]
      .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
      .join('');
    const cold = Math.max(0, 20 - state.temperature) / 35;
    const warm = Math.max(0, state.temperature - 20) / 20;
    const scene = q('.vtr-scene');
    scene.style.setProperty('--frost', cold * 0.78);
    scene.style.setProperty('--heat', warm * 0.48);
    q('.vtr-sun').setAttribute('transform', `translate(0 ${Math.round(54 * cold - 40 * warm)})`);
    animate(result, init);
  }
  function input(e) {
    const field = e.target;
    if (field.name === 'road') state.road = field.value;
    else if (field === temp || field === charge) state[field.name] = Number(field.value);
    else return;
    update();
  }
  function reset() {
    Object.assign(state, { road: 'mixed', temperature: 20, charge: 100 });
    charge.value = '100';
    temp.value = '20';
    q('input[value="mixed"]').checked = true;
    update();
  }
  root.addEventListener('input', input);
  q('.vtr-reset').addEventListener('click', reset);
  update(true);
  return () => {
    cancelAnimationFrame(frame);
    root.removeEventListener('input', input);
    q('.vtr-reset').removeEventListener('click', reset);
    root.remove();
  };
}
