import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import { getFacilities } from '@/lib/resort-data';
import type { FacilityDoc } from '@/lib/types';

function slugify(str: string): string {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function GET() {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;
  const facilities = await getFacilities({ includeInactive: true });
  return NextResponse.json({ facilities });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const body = (await request.json()) as Partial<FacilityDoc>;
    if (!body.label?.trim() || !body.title?.trim()) {
      return NextResponse.json({ error: 'Label and title are required.' }, { status: 400 });
    }
    const id = body.id?.trim() ? slugify(body.id) : slugify(body.label) || `fac-${Date.now()}`;
    const db = await getDb();
    const existing = await db.collection('facilities').findOne({ id });
    if (existing) {
      return NextResponse.json({ error: `Facility "${id}" already exists.` }, { status: 409 });
    }

    const doc: FacilityDoc = {
      id,
      label: body.label.trim(),
      kicker: body.kicker?.trim() || 'Feature',
      title: body.title.trim(),
      text: body.text?.trim() || '',
      highlights: Array.isArray(body.highlights) ? body.highlights.map((h) => String(h).trim()).filter(Boolean) : [],
      icon: body.icon || 'Sparkles',
      photo: body.photo?.src
        ? { src: body.photo.src, w: Number(body.photo.w) || 1280, h: Number(body.photo.h) || 960, alt: body.photo.alt || body.title.trim() }
        : null,
      focal: body.focal || undefined,
      mapNo: body.mapNo ? Number(body.mapNo) : undefined,
      href: body.href?.trim() || '/experiences',
      active: body.active !== false,
      order: Number(body.order) || 99,
    };

    await db.collection('facilities').insertOne(doc);
    revalidatePath('/', 'layout');
    return NextResponse.json({ facility: doc }, { status: 201 });
  } catch (err) {
    console.error('Create facility error:', err);
    return NextResponse.json({ error: 'Unable to create facility.' }, { status: 500 });
  }
}
