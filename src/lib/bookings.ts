import { randomInt } from 'node:crypto';
import { ObjectId } from 'mongodb';
import { getDb } from './mongodb';
import { MAX_STAY_NIGHTS, addDaysIso, calculateStayTotal, countNights, isValidIsoDate, listNights, todayIso } from './dates';
import { getRooms } from './resort-data';
import type { BookingDoc, BookingSource, BookingStatus, PublicBookingSlot, RoomDoc } from './types';

const BLOCKING_STATUSES: BookingStatus[] = ['pending', 'confirmed', 'blocked'];

export class BookingConflictError extends Error {
  constructor(message = 'The selected dates overlap with an existing booking or blocked period.') {
    super(message);
    this.name = 'BookingConflictError';
  }
}

export class BookingValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BookingValidationError';
  }
}

function generateBookingRef(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand = Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join('');
  return `RL-${datePart}-${rand}`;
}

function serializeBooking(doc: Record<string, unknown>): BookingDoc {
  const roomIds = Array.isArray(doc.roomIds)
    ? doc.roomIds.map(String)
    : doc.roomId && doc.roomId !== 'multi'
      ? [String(doc.roomId)]
      : [];

  return {
    _id: String(doc._id),
    bookingRef: String(doc.bookingRef),
    roomId: String(doc.roomId),
    roomIds,
    roomName: String(doc.roomName),
    isWholeResort: Boolean(doc.isWholeResort),
    checkIn: String(doc.checkIn),
    checkOut: String(doc.checkOut),
    nights: Number(doc.nights),
    guests: Number(doc.guests),
    guestName: String(doc.guestName ?? ''),
    guestEmail: String(doc.guestEmail ?? ''),
    guestPhone: String(doc.guestPhone ?? ''),
    message: String(doc.message ?? ''),
    adminNotes: String(doc.adminNotes ?? ''),
    status: doc.status as BookingStatus,
    source: (doc.source as BookingSource) ?? 'website',
    totalPrice: typeof doc.totalPrice === 'number' ? doc.totalPrice : null,
    currency: String(doc.currency ?? 'USD'),
    createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : String(doc.createdAt),
    updatedAt: doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : String(doc.updatedAt),
  };
}

export interface CreateBookingInput {
  roomId?: string;
  roomIds?: string[];
  isWholeResort?: boolean;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestEmail?: string;
  guestPhone?: string;
  message?: string;
  adminNotes?: string;
  status?: BookingStatus;
  source?: BookingSource;
  allowPastDates?: boolean;
  totalPrice?: number | null;
}

const TEXT_LIMITS = { guestName: 80, guestEmail: 120, guestPhone: 30, message: 1000, adminNotes: 2000 } as const;

function checkTextLimits(values: Partial<Record<keyof typeof TEXT_LIMITS, unknown>>): void {
  for (const [field, max] of Object.entries(TEXT_LIMITS)) {
    const value = values[field as keyof typeof TEXT_LIMITS];
    if (value === undefined) continue;
    if (typeof value !== 'string') throw new BookingValidationError('Please check the details you entered.');
    if (value.length > max) throw new BookingValidationError(`Please keep each field short (limit ${max} characters).`);
  }
}

function checkStayLength(checkIn: string, checkOut: string): void {
  if (countNights(checkIn, checkOut) > MAX_STAY_NIGHTS) {
    throw new BookingValidationError(`A stay cannot be longer than ${MAX_STAY_NIGHTS} nights.`);
  }
}

export async function createBooking(input: CreateBookingInput): Promise<BookingDoc> {
  const {
    roomId,
    roomIds: inputRoomIds,
    isWholeResort = false,
    checkIn,
    checkOut,
    guests,
    guestName,
    guestEmail = '',
    guestPhone = '',
    message = '',
    adminNotes = '',
    status = 'pending',
    source = 'website',
    allowPastDates = false,
    totalPrice,
  } = input;

  if (!isValidIsoDate(checkIn) || !isValidIsoDate(checkOut)) {
    throw new BookingValidationError('Please select valid check-in and check-out dates.');
  }
  if (checkOut <= checkIn) {
    throw new BookingValidationError('Check-out date must be after check-in date.');
  }
  if (!allowPastDates && checkIn < todayIso()) {
    throw new BookingValidationError('Check-in date cannot be in the past.');
  }
  if (!allowPastDates && checkIn > addDaysIso(todayIso(), 730)) {
    throw new BookingValidationError('Bookings open up to two years ahead.');
  }
  checkStayLength(checkIn, checkOut);
  checkTextLimits({ guestName, guestEmail, guestPhone, message, adminNotes });

  const allRooms = await getRooms({ includeInactive: allowPastDates });
  const availableCustomerRooms = allRooms.filter((r) => r.active && !r.temporarilyUnavailable);

  let requestedIds: string[] = [];
  if (isWholeResort) {
    const baseList = allowPastDates ? allRooms.filter((r) => r.active) : availableCustomerRooms;
    requestedIds = baseList.map((r) => r.id);
    if (requestedIds.length === 0) {
      throw new BookingValidationError('No properties are currently available for whole-resort booking.');
    }
  } else if (Array.isArray(inputRoomIds) && inputRoomIds.length > 0) {
    requestedIds = Array.from(new Set(inputRoomIds.map((id) => String(id).trim()).filter(Boolean)));
  } else if (roomId && roomId.trim()) {
    requestedIds = [roomId.trim()];
  }

  if (requestedIds.length === 0) {
    throw new BookingValidationError('Please select at least one property.');
  }

  const roomMap = new Map(allRooms.map((r) => [r.id, r]));
  const targetRooms: RoomDoc[] = [];
  for (const rid of requestedIds) {
    const found = roomMap.get(rid);
    if (!found) {
      throw new BookingValidationError('Selected property was not found.');
    }
    if (!allowPastDates && (!found.active || found.temporarilyUnavailable)) {
      throw new BookingValidationError(`${found.name} is temporarily unavailable for booking.`);
    }
    targetRooms.push(found);
  }

  if (status !== 'blocked') {
    if (!guestName.trim()) {
      throw new BookingValidationError('Guest name is required.');
    }
    if (!Number.isFinite(guests) || guests < 1 || guests > 40) {
      throw new BookingValidationError('Number of guests must be between 1 and 40.');
    }
  }

  if (!allowPastDates) {
    if (!guestPhone.trim() && !guestEmail.trim()) {
      throw new BookingValidationError('Please enter a phone number or email address so we can reach you.');
    }
    const capacity = targetRooms.reduce((sum, r) => sum + (r.maxGuests || 2), 0);
    if (guests > capacity) {
      throw new BookingValidationError(
        `The selected stays sleep up to ${capacity} guests. Add another property or contact us.`
      );
    }
  }

  if (guestEmail && !/^\S+@\S+\.\S+$/.test(guestEmail.trim())) {
    throw new BookingValidationError('Please enter a valid email address.');
  }

  const nights = countNights(checkIn, checkOut);
  const nightDates = listNights(checkIn, checkOut);
  if (nights <= 0 || nightDates.length !== nights) {
    throw new BookingValidationError('Stay must be at least 1 night.');
  }

  const db = await getDb();

  // Fast pre-check against bookings collection across all requested roomIds
  if (BLOCKING_STATUSES.includes(status)) {
    const overlap = await db.collection('bookings').findOne({
      $or: [{ roomId: { $in: requestedIds } }, { roomIds: { $in: requestedIds } }],
      status: { $in: BLOCKING_STATUSES },
      checkIn: { $lt: checkOut },
      checkOut: { $gt: checkIn },
    });
    if (overlap) {
      throw new BookingConflictError(
        `One or more selected properties are already booked or blocked between ${overlap.checkIn} and ${overlap.checkOut}.`
      );
    }
  }

  const bookingId = new ObjectId();
  const now = new Date();
  const computedPrice =
    typeof totalPrice === 'number'
      ? totalPrice
      : status !== 'blocked'
        ? calculateStayTotal(targetRooms, checkIn, checkOut, Math.round(guests))
        : null;

  const isAllAvailable =
    isWholeResort ||
    (availableCustomerRooms.length > 0 &&
      availableCustomerRooms.every((r) => requestedIds.includes(r.id)) &&
      requestedIds.length > 1);

  const displayRoomName = isAllAvailable
    ? `Entire Resort (${targetRooms.map((r) => r.name).join(', ')})`
    : targetRooms.map((r) => r.name).join(' + ');

  const doc = {
    _id: bookingId,
    bookingRef: generateBookingRef(),
    roomId: requestedIds.length === 1 ? requestedIds[0] : 'multi',
    roomIds: requestedIds,
    roomName: displayRoomName,
    isWholeResort: isAllAvailable,
    checkIn,
    checkOut,
    nights,
    guests: status === 'blocked' ? 0 : Math.round(guests),
    guestName: status === 'blocked' ? guestName.trim() || 'Blocked by Resort' : guestName.trim(),
    guestEmail: guestEmail.trim(),
    guestPhone: guestPhone.trim(),
    message: message.trim(),
    adminNotes: adminNotes.trim(),
    status,
    source,
    totalPrice: computedPrice,
    currency: targetRooms[0]?.currency ?? 'USD',
    createdAt: now,
    updatedAt: now,
  };

  if (BLOCKING_STATUSES.includes(status)) {
    const nightDocs: { roomId: string; date: string; bookingId: ObjectId; status: BookingStatus }[] = [];
    for (const rid of requestedIds) {
      for (const date of nightDates) {
        nightDocs.push({ roomId: rid, date, bookingId, status });
      }
    }

    try {
      await db.collection('booking_nights').insertMany(nightDocs, { ordered: true });
    } catch (err: unknown) {
      await db.collection('booking_nights').deleteMany({ bookingId });
      const mongoErr = err as { code?: number };
      if (mongoErr?.code === 11000) {
        throw new BookingConflictError('One or more selected properties are no longer available for those dates.');
      }
      throw err;
    }
  }

  try {
    await db.collection('bookings').insertOne(doc);
  } catch (err) {
    await db.collection('booking_nights').deleteMany({ bookingId });
    throw err;
  }

  return serializeBooking(doc);
}

export async function getPublicAvailability(params: {
  roomId?: string;
  from?: string;
  to?: string;
}): Promise<PublicBookingSlot[]> {
  const fetchOnce = async () => {
    const db = await getDb();
    const query: Record<string, unknown> = {
      status: { $in: BLOCKING_STATUSES },
    };
    if (params.roomId && params.roomId !== 'all') {
      query.$or = [{ roomId: params.roomId }, { roomIds: params.roomId }];
    }
    if (params.from && isValidIsoDate(params.from)) {
      query.checkOut = { $gt: params.from };
    }
    if (params.to && isValidIsoDate(params.to)) {
      query.checkIn = { $lt: params.to };
    }

    const rows = await db
      .collection('bookings')
      .find(query, { projection: { roomId: 1, roomIds: 1, checkIn: 1, checkOut: 1 } })
      .sort({ checkIn: 1 })
      .toArray();

    const expanded: PublicBookingSlot[] = [];
    for (const r of rows) {
      const ids = Array.isArray(r.roomIds) && r.roomIds.length > 0 ? r.roomIds.map(String) : [String(r.roomId)];
      for (const rid of ids) {
        if (params.roomId && params.roomId !== 'all' && rid !== params.roomId) continue;
        expanded.push({
          roomId: rid,
          checkIn: String(r.checkIn),
          checkOut: String(r.checkOut),
          status: 'booked',
        });
      }
    }
    return expanded;
  };

  try {
    return await fetchOnce();
  } catch {
    await new Promise((r) => setTimeout(r, 350));
    return fetchOnce();
  }
}

export async function listAdminBookings(params: {
  roomId?: string;
  status?: string;
  from?: string;
  to?: string;
  q?: string;
} = {}): Promise<BookingDoc[]> {
  const db = await getDb();
  const query: Record<string, unknown> = {};

  if (params.roomId && params.roomId !== 'all') {
    query.$or = [{ roomId: params.roomId }, { roomIds: params.roomId }];
  }
  if (params.status && params.status !== 'all') {
    query.status = params.status;
  }
  if (params.from && isValidIsoDate(params.from)) {
    query.checkOut = { $gt: params.from };
  }
  if (params.to && isValidIsoDate(params.to)) {
    query.checkIn = { $lt: params.to };
  }
  if (params.q && params.q.trim()) {
    const rx = new RegExp(params.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    query.$and = [
      ...(Array.isArray(query.$and) ? query.$and : []),
      { $or: [{ guestName: rx }, { guestEmail: rx }, { guestPhone: rx }, { bookingRef: rx }, { roomName: rx }] },
    ];
  }

  const rows = await db.collection('bookings').find(query).sort({ checkIn: 1, createdAt: -1 }).toArray();
  return rows.map((r) => serializeBooking(r as Record<string, unknown>));
}

export async function updateAdminBooking(
  id: string,
  patch: Partial<{
    roomId: string;
    roomIds: string[];
    checkIn: string;
    checkOut: string;
    guests: number;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    message: string;
    adminNotes: string;
    status: BookingStatus;
    totalPrice: number | null;
  }>
): Promise<BookingDoc> {
  if (!ObjectId.isValid(id)) {
    throw new BookingValidationError('Invalid booking ID.');
  }
  if (patch.status !== undefined && ![...BLOCKING_STATUSES, 'cancelled'].includes(patch.status)) {
    throw new BookingValidationError('Unknown booking status.');
  }
  if (patch.guests !== undefined && (!Number.isInteger(patch.guests) || patch.guests < 0 || patch.guests > 40)) {
    throw new BookingValidationError('Number of guests must be between 0 and 40.');
  }
  if (
    patch.totalPrice !== undefined &&
    patch.totalPrice !== null &&
    (!Number.isFinite(patch.totalPrice) || patch.totalPrice < 0)
  ) {
    throw new BookingValidationError('Total price must be zero or more.');
  }
  checkTextLimits(patch);

  const db = await getDb();
  const objectId = new ObjectId(id);
  const existing = await db.collection('bookings').findOne({ _id: objectId });
  if (!existing) {
    throw new BookingValidationError('Booking not found.');
  }

  const existingRoomIds =
    Array.isArray(existing.roomIds) && existing.roomIds.length > 0
      ? existing.roomIds.map(String)
      : [String(existing.roomId)];

  const nextRoomIds =
    Array.isArray(patch.roomIds) && patch.roomIds.length > 0
      ? Array.from(new Set(patch.roomIds.map(String)))
      : patch.roomId && patch.roomId !== 'multi'
        ? [patch.roomId]
        : existingRoomIds;

  const nextCheckIn = patch.checkIn ?? String(existing.checkIn);
  const nextCheckOut = patch.checkOut ?? String(existing.checkOut);
  const nextStatus = patch.status ?? (existing.status as BookingStatus);

  if (!isValidIsoDate(nextCheckIn) || !isValidIsoDate(nextCheckOut) || nextCheckOut <= nextCheckIn) {
    throw new BookingValidationError('Check-out date must be after check-in date.');
  }

  checkStayLength(nextCheckIn, nextCheckOut);

  const allRooms = await getRooms({ includeInactive: true });
  const roomMap = new Map(allRooms.map((r) => [r.id, r]));
  const targetRooms: RoomDoc[] = [];
  for (const rid of nextRoomIds) {
    const r = roomMap.get(rid);
    if (!r) throw new BookingValidationError('Selected property was not found.');
    targetRooms.push(r);
  }

  const nights = countNights(nextCheckIn, nextCheckOut);
  const nextNightDates = listNights(nextCheckIn, nextCheckOut);

  const wasBlocking = BLOCKING_STATUSES.includes(existing.status as BookingStatus);
  const willBlock = BLOCKING_STATUSES.includes(nextStatus);
  const roomsChanged =
    nextRoomIds.length !== existingRoomIds.length ||
    nextRoomIds.some((rid, i) => rid !== existingRoomIds[i]);
  const datesOrRoomChanged =
    roomsChanged || nextCheckIn !== String(existing.checkIn) || nextCheckOut !== String(existing.checkOut);

  if (willBlock) {
    const overlap = await db.collection('bookings').findOne({
      _id: { $ne: objectId },
      $or: [{ roomId: { $in: nextRoomIds } }, { roomIds: { $in: nextRoomIds } }],
      status: { $in: BLOCKING_STATUSES },
      checkIn: { $lt: nextCheckOut },
      checkOut: { $gt: nextCheckIn },
    });
    if (overlap) {
      throw new BookingConflictError(
        `One or more selected properties already have a booking/block (${overlap.checkIn} to ${overlap.checkOut}) overlapping those dates.`
      );
    }
  }

  if (wasBlocking && (!willBlock || datesOrRoomChanged)) {
    await db.collection('booking_nights').deleteMany({ bookingId: objectId });
  }

  if (willBlock && (!wasBlocking || datesOrRoomChanged)) {
    const nightDocs: { roomId: string; date: string; bookingId: ObjectId; status: BookingStatus }[] = [];
    for (const rid of nextRoomIds) {
      for (const date of nextNightDates) {
        nightDocs.push({ roomId: rid, date, bookingId: objectId, status: nextStatus });
      }
    }
    try {
      await db.collection('booking_nights').insertMany(nightDocs, { ordered: true });
    } catch (err: unknown) {
      await db.collection('booking_nights').deleteMany({ bookingId: objectId });
      if (wasBlocking) {
        const oldNights = listNights(String(existing.checkIn), String(existing.checkOut));
        const restoreDocs: { roomId: string; date: string; bookingId: ObjectId; status: unknown }[] = [];
        for (const rid of existingRoomIds) {
          for (const date of oldNights) {
            restoreDocs.push({ roomId: rid, date, bookingId: objectId, status: existing.status });
          }
        }
        if (restoreDocs.length > 0) {
          await db.collection('booking_nights').insertMany(restoreDocs, { ordered: false }).catch(() => {});
        }
      }
      const mongoErr = err as { code?: number };
      if (mongoErr?.code === 11000) {
        throw new BookingConflictError('Selected dates conflict with an existing reservation.');
      }
      throw err;
    }
  } else if (willBlock && wasBlocking && nextStatus !== existing.status) {
    await db.collection('booking_nights').updateMany({ bookingId: objectId }, { $set: { status: nextStatus } });
  }

  const activeRoomsCount = allRooms.filter((r) => r.active).length;
  const isWhole = nextRoomIds.length > 1 && nextRoomIds.length >= activeRoomsCount;
  const displayRoomName = isWhole
    ? `Entire Resort (${targetRooms.map((r) => r.name).join(', ')})`
    : targetRooms.map((r) => r.name).join(' + ');

  const updateFields: Record<string, unknown> = {
    roomId: nextRoomIds.length === 1 ? nextRoomIds[0] : 'multi',
    roomIds: nextRoomIds,
    roomName: displayRoomName,
    isWholeResort: isWhole,
    checkIn: nextCheckIn,
    checkOut: nextCheckOut,
    nights,
    status: nextStatus,
    currency: targetRooms[0]?.currency ?? 'USD',
    updatedAt: new Date(),
  };

  if (patch.guests !== undefined) updateFields.guests = patch.guests;
  if (patch.guestName !== undefined) updateFields.guestName = patch.guestName.trim();
  if (patch.guestEmail !== undefined) updateFields.guestEmail = patch.guestEmail.trim();
  if (patch.guestPhone !== undefined) updateFields.guestPhone = patch.guestPhone.trim();
  if (patch.message !== undefined) updateFields.message = patch.message.trim();
  if (patch.adminNotes !== undefined) updateFields.adminNotes = patch.adminNotes.trim();
  if (patch.totalPrice !== undefined) {
    updateFields.totalPrice = patch.totalPrice;
  } else if (datesOrRoomChanged && nextStatus !== 'blocked') {
    const guestCount = patch.guests ?? Number(existing.guests || 2);
    updateFields.totalPrice = calculateStayTotal(targetRooms, nextCheckIn, nextCheckOut, guestCount);
  }

  const updated = await db
    .collection('bookings')
    .findOneAndUpdate({ _id: objectId }, { $set: updateFields }, { returnDocument: 'after' });

  if (!updated) {
    throw new BookingValidationError('Failed to update booking.');
  }
  return serializeBooking(updated as Record<string, unknown>);
}

export async function deleteAdminBooking(id: string): Promise<void> {
  if (!ObjectId.isValid(id)) {
    throw new BookingValidationError('Invalid booking ID.');
  }
  const db = await getDb();
  const objectId = new ObjectId(id);
  await db.collection('booking_nights').deleteMany({ bookingId: objectId });
  await db.collection('bookings').deleteOne({ _id: objectId });
}

export async function getBookingByRef(ref: string): Promise<BookingDoc | null> {
  const db = await getDb();
  const doc = await db.collection('bookings').findOne({ bookingRef: ref.trim().toUpperCase() });
  return doc ? serializeBooking(doc as Record<string, unknown>) : null;
}
