// Independent design assumptions, not homologated vehicle data.
// Scaling by integer basis points keeps ties consistent between views.
export const roads = Object.freeze({ mixed: 100, motorway: 84, alpine: 78 });

export function estimate({
  trim = 'gt',
  wheel = 'tour',
  charge = 100,
  temperature = 20,
  road = 'mixed',
} = {}) {
  if (!['gt', 'gts'].includes(trim) || !['tour', 'aero'].includes(wheel) || !Object.hasOwn(roads, road))
    throw new RangeError('Unknown vehicle or road');
  if (
    !Number.isInteger(temperature) ||
    temperature < -15 ||
    temperature > 40 ||
    !Number.isInteger(charge) ||
    charge < 10 ||
    charge > 100
  )
    throw new RangeError('Outside the control limits');

  const nominal = trim === 'gts' ? 540 : 620;
  const reference = Math.round((nominal * (wheel === 'aero' ? 96 : 100)) / 100);
  const climate = 1000 - Math.abs(temperature - 20) * (temperature < 20 ? 8 : 6);
  const km = Math.round((reference * charge * roads[road] * climate) / 10_000_000);
  return { reference, km, difference: km - reference, climate: climate / 10, route: roads[road] };
}
