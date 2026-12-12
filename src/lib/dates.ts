import type { RoomDoc } from './types';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (y < 1900 || y > 2100) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** Today's date at the resort (Sri Lanka), so a server running on UTC agrees with guests on the ground. */
export function todayIso(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export const MAX_STAY_NIGHTS = 180;

export function addDaysIso(iso: string, days: number): string {
  if (!isValidIsoDate(iso)) return iso;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toISOString().slice(0, 10);
}

/**
 * Returns true if the night starting on `iso` is a Friday or Saturday night.
 */
export function isWeekendNight(iso: string): boolean {
  if (!isValidIsoDate(iso)) return false;
  const [y, m, d] = iso.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return dow === 5 || dow === 6;
}

/**
 * Returns every night [checkIn, checkOut) as YYYY-MM-DD strings, or an empty list when the range
 * is invalid or longer than MAX_STAY_NIGHTS.
 */
export function listNights(checkIn: string, checkOut: string): string[] {
  const count = countNights(checkIn, checkOut);
  if (count <= 0 || count > MAX_STAY_NIGHTS) return [];
  return Array.from({ length: count }, (_, i) => addDaysIso(checkIn, i));
}

export function countNights(checkIn: string, checkOut: string): number {
  if (!isValidIsoDate(checkIn) || !isValidIsoDate(checkOut) || checkOut <= checkIn) return 0;
  const [y1, m1, d1] = checkIn.split('-').map(Number);
  const [y2, m2, d2] = checkOut.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 86_400_000);
}

type PricedRoom = Pick<
  RoomDoc,
  'id' | 'order' | 'pricePerNight' | 'weekdayRate' | 'weekendRate' | 'extraGuestRate' | 'baseGuests' | 'maxGuests'
>;

/**
 * Estimated total for one or more stays booked together. Used by both the booking form and the server,
 * so the two always agree. Extra-guest charges apply only above the guests included across all stays.
 * Returns null when the dates are invalid or any selected stay has no published rate.
 */
export function calculateStayTotal(rooms: PricedRoom[], checkIn: string, checkOut: string, guests: number): number | null {
  const nights = listNights(checkIn, checkOut);
  if (rooms.length === 0 || nights.length === 0) return null;

  const ordered = [...rooms].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  let extraGuests = Math.max(0, guests - ordered.reduce((sum, r) => sum + (r.baseGuests ?? 2), 0));
  let total = 0;

  for (const room of ordered) {
    const base = room.pricePerNight || 0;
    const weekday = (room.weekdayRate ?? 0) > 0 ? room.weekdayRate! : base;
    const weekend = (room.weekendRate ?? 0) > 0 ? room.weekendRate! : base;
    if (weekday <= 0 && weekend <= 0) return null;

    for (const night of nights) total += isWeekendNight(night) ? weekend || weekday : weekday || weekend;

    const taken = Math.min(extraGuests, Math.max(0, room.maxGuests - (room.baseGuests ?? 2)));
    total += taken * (room.extraGuestRate ?? 0) * nights.length;
    extraGuests -= taken;
  }

  return total;
}

/**
 * Half-open interval overlap check: [aIn, aOut) overlaps [bIn, bOut) iff aIn < bOut && aOut > bIn.
 */
export function rangesOverlap(aIn: string, aOut: string, bIn: string, bOut: string): boolean {
  return aIn < bOut && aOut > bIn;
}

export function formatReadableDate(iso: string): string {
  if (!isValidIsoDate(iso)) return iso;
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
