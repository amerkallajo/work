export const prices = {
  trim: { gt: 148000, gts: 174000 },
  paint: { garnet: 0, silver: 1400, onyx: 1800, pine: 2600, azure: 2200 },
  wheel: { tour: 0, aero: 3600 },
  cabin: { saddle: 0, ivory: 2300, graphite: 1200 },
  extras: { winter: 1600, sound: 2800, luggage: 1900 },
};
export const trims = ['gt', 'gts'],
  categories = ['trim', 'paint', 'wheel', 'cabin', 'extras'];
export const views = ['front', 'profile', 'rear'];
export const extras = Object.keys(prices.extras);
export const defaults = () => ({
  trim: 'gt',
  paint: 'garnet',
  wheel: 'tour',
  cabin: 'saddle',
  extras: [],
});
export function change(spec, category, id) {
  if (!Object.hasOwn(prices, category) || !Object.hasOwn(prices[category], id))
    throw new RangeError('Unknown component');
  if (category === 'extras')
    return { ...spec, extras: extras.filter((k) => spec.extras.includes(k) !== (k === id)) };
  return { ...spec, [category]: id };
}
export function encode(spec) {
  const indices = ['paint', 'wheel', 'cabin'].map((k) => Object.keys(prices[k]).indexOf(spec[k]) + 1);
  return [
    spec.trim.toUpperCase(),
    indices.join(''),
    extras.map((k) => Number(spec.extras.includes(k))).join(''),
  ].join('-');
}
export function decode(code) {
  const m = /^(GT|GTS)-([1-5])([12])([1-3])-([01]{3})$/.exec(code);
  if (!m) return null;
  return {
    trim: m[1].toLowerCase(),
    paint: Object.keys(prices.paint)[m[2] - 1],
    wheel: Object.keys(prices.wheel)[m[3] - 1],
    cabin: Object.keys(prices.cabin)[m[4] - 1],
    extras: extras.filter((_, i) => m[5][i] === '1'),
  };
}
export function total(spec) {
  return categories.reduce(
    (n, k) =>
      n +
      (k === 'extras' ? spec.extras.reduce((a, id) => a + prices.extras[id], 0) : prices[k][spec[k]]),
    0,
  );
}
export function data(spec) {
  const r = spec.trim === 'gt';
  const distance = Math.round((r ? 620 : 540) * (spec.wheel === 'aero' ? 0.96 : 1));
  return {
    distance,
    sprint: r ? 4.1 : 3.2,
    power: r ? 360 : 490,
    speed: r ? 250 : 280,
    drive: spec.trim,
    battery: 98,
    charge: 21,
    seats: '2+2',
  };
}
export function parseGarage(json) {
  try {
    const arr = JSON.parse(json);
    return Array.isArray(arr)
      ? Array.from(new Set(arr.filter((item) => typeof item === 'string' && decode(item)))).slice(0, 3)
      : [];
  } catch {
    return [];
  }
}
