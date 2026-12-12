import type { RoomDoc } from './types';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (y < 1900 || y > 2100) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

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
 * Returns every night [checkIn, checkOut) as YYYY-MM-DD strings.
 */
export function listNights(checkIn: string, checkOut: string): string[] {
  if (!isValidIsoDate(checkIn) || !isValidIsoDate(checkOut) || checkOut <= checkIn) {
    return [];
  }
  const nights: string[] = [];
  let cursor = checkIn;
  let guard = 0;
  while (cursor < checkOut && guard < 180) {
    nights.push(cursor);
    cursor = addDaysIso(cursor, 1);
    guard += 1;
  }
  if (cursor !== checkOut) {
    throw new Error('Booking stay cannot exceed 180 nights.');
  }
  return nights;
}

export function countNights(checkIn: string, checkOut: string): number {
  if (!isValidIsoDate(checkIn) || !isValidIsoDate(checkOut) || checkOut <= checkIn) return 0;
  const [y1, m1, d1] = checkIn.split('-').map(Number);
  const [y2, m2, d2] = checkOut.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / 86_400_000);
}

/**
 * Calculates total stay estimate using weekday/weekend rates + extra guest rate if configured.
 * Returns null if no nightly rates are published (> 0).
 */
export function calculateStayPrice(
  room: Pick<RoomDoc, 'pricePerNight' | 'weekdayRate' | 'weekendRate' | 'extraGuestRate' | 'baseGuests'>,
  checkIn: string,
  checkOut: string,
  guests: number
): number | null {
  const nights = listNights(checkIn, checkOut);
  if (nights.length === 0) return null;

  const base = room.pricePerNight || 0;
  const wd = (room.weekdayRate ?? 0) > 0 ? room.weekdayRate! : base;
  const we = (room.weekendRate ?? 0) > 0 ? room.weekendRate! : base;

  if (wd <= 0 && we <= 0) return null;

  let total = 0;
  for (const n of nights) {
    total += isWeekendNight(n) ? we || wd : wd || we;
  }

  const extraRate = room.extraGuestRate ?? 0;
  const includedGuests = room.baseGuests ?? 2;
  if (extraRate > 0 && guests > includedGuests) {
    total += (guests - includedGuests) * extraRate * nights.length;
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
