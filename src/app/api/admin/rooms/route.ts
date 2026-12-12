import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import { getRooms } from '@/lib/resort-data';
import type { RoomDoc } from '@/lib/types';

function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function GET() {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  const rooms = await getRooms({ includeInactive: true });
  return NextResponse.json({ rooms });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const body = (await request.json()) as Partial<RoomDoc>;
    if (!body.name?.trim()) {
      return NextResponse.json({ error: 'Room name is required.' }, { status: 400 });
    }
    const id = body.id?.trim() ? slugify(body.id) : slugify(body.name);
    if (!id) {
      return NextResponse.json({ error: 'Invalid room ID.' }, { status: 400 });
    }

    const db = await getDb();
    const existing = await db.collection('rooms').findOne({ id });
    if (existing) {
      return NextResponse.json({ error: `A room with ID "${id}" already exists.` }, { status: 409 });
    }

    const coverPhoto = body.photo?.src
      ? {
          src: body.photo.src,
          w: Number(body.photo.w) || 1280,
          h: Number(body.photo.h) || 960,
          alt: body.photo.alt || body.name.trim(),
          label: body.photo.label || 'Exterior View',
        }
      : {
          src: '/images/hero/villa-pool-day.jpg',
          w: 1280,
          h: 960,
          alt: body.name.trim(),
          label: 'Exterior View',
        };

    const doc: RoomDoc = {
      id,
      name: body.name.trim(),
      summary: body.summary?.trim() || 'Eco-resort stay among granite and forest',
      description: body.description?.trim() || '',
      features: Array.isArray(body.features) ? body.features.map((f) => String(f).trim()).filter(Boolean) : [],
      photo: coverPhoto,
      gallery: Array.isArray(body.gallery) && body.gallery.length > 0 ? body.gallery : [coverPhoto],
      mapNo: Number(body.mapNo) || 14,
      pricePerNight: Math.max(0, Number(body.pricePerNight) || 0),
      weekdayRate: Math.max(0, Number(body.weekdayRate) || 0),
      weekendRate: Math.max(0, Number(body.weekendRate) || 0),
      extraGuestRate: Math.max(0, Number(body.extraGuestRate) || 0),
      baseGuests: Math.max(1, Number(body.baseGuests) || 2),
      currency: body.currency === 'LKR' ? 'LKR' : 'USD',
      maxGuests: Math.max(1, Number(body.maxGuests) || 2),
      specs: {
        bedrooms: Math.max(1, Number(body.specs?.bedrooms) || 1),
        beds: body.specs?.beds?.trim() || '1 Double Bed',
        bathroom: body.specs?.bathroom?.trim() || 'Private en-suite bathroom',
        hasAC: Boolean(body.specs?.hasAC),
        hasHotWater: body.specs?.hasHotWater !== false,
        hasWifi: body.specs?.hasWifi !== false,
        hasBalcony: Boolean(body.specs?.hasBalcony),
        breakfastIncluded: Boolean(body.specs?.breakfastIncluded),
      },
      active: body.active !== false,
      temporarilyUnavailable: Boolean(body.temporarilyUnavailable),
      order: Number(body.order) || 99,
    };

    await db.collection('rooms').insertOne(doc);
    revalidatePath('/', 'layout');
    return NextResponse.json({ room: doc }, { status: 201 });
  } catch (err) {
    console.error('Create room error:', err);
    return NextResponse.json({ error: 'Unable to create stay.' }, { status: 500 });
  }
}
