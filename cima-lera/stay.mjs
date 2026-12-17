// Use UTC epoch days for calendar arithmetic. No time-of-day crosses a DST boundary.
export const day = 86400000;
export const dateAt = (value) => new Date(value * day);
export const iso = (value) => dateAt(value).toISOString().slice(0, 10);
export const toDay = (text) => Date.parse(text + 'T00:00:00Z') / day;
export const today = () =>
  toDay(
    new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Rome',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date()),
  );

export const maxNights = 14;
export const horizon = 365;
export const rooms = [
  { key: 'pine', rate: 280, size: 34, capacity: 2, blocked: 8 },
  { key: 'ridge', rate: 390, size: 48, capacity: 2, blocked: 17 },
  { key: 'loft', rate: 540, size: 82, capacity: 4, blocked: 26 },
];
export const supplements = [120, 85];

export function valid({ arrival, departure, guests }, now = today()) {
  return (
    [arrival, departure, guests].every(Number.isInteger) &&
    arrival >= now &&
    arrival < now + horizon &&
    departure <= now + horizon &&
    departure > arrival &&
    departure - arrival <= maxNights &&
    guests >= 1 &&
    guests <= 4
  );
}

// Each suite has one recurring sample maintenance night. Departure is exclusive.
export function availability(index, stay, now = today()) {
  const room = rooms[index];
  if (!room || !valid(stay, now)) return 'dates';
  if (stay.guests > room.capacity) return 'capacity';
  for (let d = stay.arrival; d < stay.departure; d++) {
    if (dateAt(d).getUTCDate() === room.blocked) return 'sold';
  }
  return 'open';
}

export function defaultStay(now = today()) {
  let arrival = now + 7;
  while (true) {
    const stay = { arrival, departure: arrival + 3, guests: 2, extras: [false, false], room: 0 };
    if (rooms.every((_, i) => availability(i, stay, now) === 'open')) return stay;
    arrival++;
  }
}

export function quote(stay, now = today()) {
  const { room, extras, arrival, departure } = stay;
  if (!Number.isInteger(room) || availability(room, stay, now) !== 'open') return null;
  const nights = departure - arrival;
  const lodging = nights * rooms[room].rate;
  const added = supplements.map((price, i) => (extras?.[i] === true ? price : 0));
  return { nights, lodging, added, total: added.reduce((sum, cost) => sum + cost, lodging) };
}
