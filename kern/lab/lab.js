import { paint } from './draw.js';
import { stops, wrap } from './gait.js';
import { words } from './words.js';

const svg = (path) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
const play = svg('<path fill="currentColor" d="M6 3 21 12 6 21z"/>');
const pause = svg('<path fill="currentColor" d="M5 4h5v16H5zM14 4h5v16h-5z"/>');
const paths = svg(
  '<g stroke="currentColor" fill="none" stroke-width="1.5"><circle cx="4" cy="16" r="2.2"/><circle cx="20" cy="8" r="2.2"/><path d="M4 14c0-8 8-14 8-2s8 6 8-2"/></g>',
);
// Highlight contact, loading, push-off and recovery around their demonstration stops.
const phaseIndex = (value) =>
  value < 0.08 || value === 1 ? 0 : value < 0.235 ? 1 : value < 0.37 ? 2 : 3;
const speeds = [0.25, 0.5, 1];

export function mountLab(container, lang = 'en', { compact = false } = {}) {
  if (!['en', 'ar', 'de'].includes(lang)) lang = 'en';
  const copy = words[lang];
  const percent = new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 1 });
  const root = document.createElement('div');
  root.className = 'klab' + (compact ? ' klab-compact' : '');
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const toggle = '<button type="button" class="klab-play"></button>';
  const controls = `
    <div class="klab-controls">
      ${toggle}
      <div class="klab-track" dir="ltr">
        <div class="klab-rule">${stops.map((t) => `<i style="left:${t * 100}%"></i>`).join('')}</div>
        <input class="klab-seek" type="range" min="0" max="1000" step="1" value="300" aria-label="${copy.progress}">
      </div>
      <span class="klab-time" dir="ltr" aria-hidden="true"></span>
      <div class="klab-speeds" role="group" aria-label="${copy.speed}" dir="ltr">
      ${speeds.map((speed) => `<button type="button">${speed.toLocaleString(lang === 'de' ? 'de' : 'en')}×</button>`).join('')}
      </div>
    </div>`;
  root.innerHTML = `
    <div class="klab-body">
      <div class="klab-panel">
        <div class="klab-view">
          <canvas role="img" aria-label="${copy.model}" dir="${root.dir}"></canvas>
          ${
            compact
              ? toggle
              : `<span class="klab-angle">${copy.view}</span>
          <button type="button" class="klab-paths" aria-pressed="true" aria-label="${copy.overlay}">
            ${paths}<span>${copy.overlay}</span>
          </button>`
          }
        </div>
        ${compact ? '' : controls}
      </div>
      ${
        compact
          ? ''
          : `<div class="klab-options" role="group" aria-label="${copy.phases}">
        <p>${copy.tip}</p>
        ${copy.steps
          .map(
            ([name, desc], i) => `<button type="button" class="klab-step" aria-label="${name}. ${desc}">
          <span class="klab-index" aria-hidden="true">0${i + 1}</span>
          <span><strong>${name}</strong><span class="klab-desc">${desc}</span></span>
        </button>`,
          )
          .join('')}
        <div class="klab-notes" aria-hidden="true">
          <span>${copy.tip}</span>
          ${copy.steps.map(([, desc]) => `<span>${desc}</span>`).join('')}
        </div>
      </div>`
      }
    </div>`;
  container.replaceChildren(root);
  const get = (s) => root.querySelector(s);
  const canvas = get('canvas');
  const playButton = get('.klab-play');
  const trailButton = get('.klab-paths');
  const notes = [...root.querySelectorAll('.klab-notes span')];
  const slider = get('.klab-seek');
  const time = get('.klab-time');
  const buttons = [...root.querySelectorAll('.klab-step')];
  const rates = [...root.querySelectorAll('.klab-speeds button')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const font = getComputedStyle(root).getPropertyValue('--mono').trim() || 'monospace';
  const controller = new AbortController();
  const { signal } = controller;
  const listen = (target, event, fn) => target?.addEventListener(event, fn, { signal });
  let active = -1,
    trails = true,
    progress = stops[2],
    speed = 0.5;
  let frame = 0,
    last = null,
    ratio = 1;
  let visible = !('IntersectionObserver' in window);
  let running = !motion.matches;

  function highlight(index) {
    if (index === active) return;
    active = index;
    if (!compact) notes.forEach((el, i) => el.classList.toggle('klab-current', i === index + 1));
    buttons.forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)));
  }
  // Keep all four illustrated phase stops available on canvas-less devices.
  if (!window.Path2D || !canvas.getContext('2d')) {
    const img = new Image();
    img.alt = copy.model;
    canvas.replaceWith(img);
    root.classList.add('klab-still');
    function show(i) {
      img.src = new URL(`step-${i}.webp`, import.meta.url).href;
      highlight(i);
    }
    show(2);
    buttons.forEach((button, i) => listen(button, 'click', () => show(i)));
    get('.klab-options p')?.remove();
    return () => {
      controller.abort();
      root.remove();
    };
  }
  function draw() {
    if (signal.aborted) return;
    paint(canvas, progress, { trails, ratio, compact, paused: !running, labels: copy.points, font });
    if (compact) return;
    const index = phaseIndex(progress);
    const pct = Math.floor(progress * 100 + 1e-8) + '%';
    const value = Math.round(progress * 1000);
    highlight(index);
    if (slider.valueAsNumber !== value) slider.valueAsNumber = value;
    // Keep each keyboard increment audible, without announcing every animation frame.
    const valueText = (running ? pct : percent.format(progress)) + ' · ' + copy.steps[index][0];
    if (slider.getAttribute('aria-valuetext') !== valueText)
      slider.setAttribute('aria-valuetext', valueText);
    slider.parentElement.style.setProperty('--pct', progress * 100 + '%');
    if (time.textContent !== pct) time.textContent = pct;
  }
  function resize() {
    if (signal.aborted) return;
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    ratio = Math.min(2, devicePixelRatio || 1, 1800 / width);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    draw();
  }
  function tick(now) {
    if (signal.aborted) return;
    if (last !== null) progress = wrap(progress + (Math.min(80, now - last) * speed) / 740);
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = null;
    if (running && visible && !document.hidden && !signal.aborted) frame = requestAnimationFrame(tick);
  }
  function playback(on) {
    running = on;
    root.classList.toggle('klab-playing', on);
    playButton.innerHTML = on ? pause : play;
    const title = on ? copy.pause : copy.play;
    playButton.setAttribute('aria-label', title);
    playButton.title = title;
    sync();
    draw();
  }
  function changeRate(rate) {
    speed = rate;
    rates.forEach((el, i) => el.setAttribute('aria-pressed', String(speeds[i] === rate)));
  }
  rates.forEach((button, i) => listen(button, 'click', () => changeRate(speeds[i])));
  buttons.forEach((button, i) =>
    listen(button, 'click', () => {
      progress = stops[i];
      playback(false);
    }),
  );
  listen(playButton, 'click', () => playback(!running));
  listen(trailButton, 'click', () => {
    trails = !trails;
    trailButton.setAttribute('aria-pressed', String(trails));
    draw();
  });
  listen(slider, 'pointerdown', () => {
    if (running) playback(false);
  });
  listen(slider, 'input', () => {
    progress = slider.valueAsNumber / 1000;
    if (running) playback(false);
    else draw();
  });
  listen(motion, 'change', () => {
    if (motion.matches) playback(false);
  });
  listen(document, 'visibilitychange', sync);
  listen(window, 'resize', resize);
  const sizeObserver = window.ResizeObserver && new ResizeObserver(resize);
  sizeObserver?.observe(canvas);
  const observer =
    window.IntersectionObserver &&
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
  observer?.observe(root);
  document.fonts?.ready.then(() => {
    if (!signal.aborted) resize();
  });
  changeRate(speed);
  resize();
  playback(running);
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    sizeObserver?.disconnect();
    observer?.disconnect();
    root.remove();
  };
}
