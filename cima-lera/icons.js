// Line drawings share a 24-unit grid so that controls align in both directions.
const shapes = {
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m2 0h2m2 0h2M7 17h2m2 0h2"/>',
  guest:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M15 5a3 3 0 0 1 0 6m2 3q5 .5 5 6"/>',
  arrow: '<path d="M2 12h19m-7-7 7 7-7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M5 5l14 14M5 19 19 5"/>',
  menu: '<path d="M2 9h20M2 15h20"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M3 12h18"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  minus: '<path d="M4 12h16"/>',
  spa: '<path d="M12 20C5 20 2.5 16 2 10c6 0 10 4 10 10Zm0 0c7 0 9.5-4 10-10-6 0-10 4-10 10ZM7 11q0-4 5-9 5 5 5 9"/>',
  car: '<path d="M2 18v-5l3-7h14l3 7v5H2Zm1-7h18M5 15h2m10 0h2M5 18v2m14-2v2"/>',
};
export const icon = (name, extra = '') =>
  `<svg class="icon ${extra}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
