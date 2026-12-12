import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { todayIso } from '@/lib/dates';
import { getDb } from '@/lib/mongodb';
import type { RoomDoc } from '@/lib/types';

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<RoomDoc>;
    const db = await getDb();

    const update: Record<string, unknown> = {};
    if (typeof body.name === 'string' && body.name.trim()) update.name = body.name.trim();
    if (typeof body.summary === 'string') update.summary = body.summary.trim();
    if (typeof body.description === 'string') update.description = body.description.trim();
    if (Array.isArray(body.features)) {
      update.features = body.features.map((f) => String(f).trim()).filter(Boolean);
    }
    if (body.photo && body.photo.src) {
      update.photo = {
        src: body.photo.src,
        w: Number(body.photo.w) || 1280,
        h: Number(body.photo.h) || 960,
        alt: body.photo.alt || '',
        label: body.photo.label || 'Exterior View',
      };
    }
    if (Array.isArray(body.gallery)) {
      update.gallery = body.gallery
        .filter((g) => g && g.src)
        .map((g) => ({
          src: g.src,
          w: Number(g.w) || 1280,
          h: Number(g.h) || 960,
          alt: g.alt || '',
          label: g.label || '',
        }));
    }
    if (body.mapNo !== undefined) update.mapNo = Number(body.mapNo) || 1;
    if (body.pricePerNight !== undefined) update.pricePerNight = Math.max(0, Number(body.pricePerNight) || 0);
    if (body.weekdayRate !== undefined) update.weekdayRate = Math.max(0, Number(body.weekdayRate) || 0);
    if (body.weekendRate !== undefined) update.weekendRate = Math.max(0, Number(body.weekendRate) || 0);
    if (body.extraGuestRate !== undefined) update.extraGuestRate = Math.max(0, Number(body.extraGuestRate) || 0);
    if (body.baseGuests !== undefined) update.baseGuests = Math.max(1, Number(body.baseGuests) || 2);
    if (body.currency === 'USD' || body.currency === 'LKR') update.currency = body.currency;
    if (body.maxGuests !== undefined) update.maxGuests = Math.max(1, Number(body.maxGuests) || 2);
    if (body.specs) {
      update.specs = {
        bedrooms: Math.max(1, Number(body.specs.bedrooms) || 1),
        beds: String(body.specs.beds ?? '1 Double Bed').trim(),
        bathroom: String(body.specs.bathroom ?? 'Private en-suite bathroom').trim(),
        hasAC: Boolean(body.specs.hasAC),
        hasHotWater: Boolean(body.specs.hasHotWater),
        hasWifi: Boolean(body.specs.hasWifi),
        hasBalcony: Boolean(body.specs.hasBalcony),
        breakfastIncluded: Boolean(body.specs.breakfastIncluded),
      };
    }
    if (typeof body.active === 'boolean') update.active = body.active;
    if (typeof body.temporarilyUnavailable === 'boolean') update.temporarilyUnavailable = body.temporarilyUnavailable;
    if (body.order !== undefined) update.order = Number(body.order) || 1;

    const updated = await db
      .collection('rooms')
      .findOneAndUpdate({ id }, { $set: update }, { returnDocument: 'after' });

    if (!updated) {
      return NextResponse.json({ error: 'Stay not found.' }, { status: 404 });
    }
    revalidatePath('/', 'layout');
    const { _id, ...room } = updated;
    void _id;
    return NextResponse.json({ room });
  } catch (err) {
    console.error('Update room error:', err);
    return NextResponse.json({ error: 'Unable to update stay.' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const { id } = await context.params;
    const db = await getDb();
    const activeBooking = await db.collection('bookings').findOne({
      $or: [{ roomId: id }, { roomIds: id }],
      status: { $in: ['pending', 'confirmed', 'blocked'] },
      checkOut: { $gte: todayIso() },
    });
    if (activeBooking) {
      return NextResponse.json(
        { error: 'Cannot delete a stay with active or pending bookings. Deactivate it instead.' },
        { status: 409 }
      );
    }
    await db.collection('rooms').deleteOne({ id });
    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Delete room error:', err);
    return NextResponse.json({ error: 'Unable to delete stay.' }, { status: 500 });
  }
}
