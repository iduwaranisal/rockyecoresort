import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import type { FacilityDoc } from '@/lib/types';

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<FacilityDoc>;
    const update: Record<string, unknown> = {};

    if (typeof body.label === 'string' && body.label.trim()) update.label = body.label.trim();
    if (typeof body.kicker === 'string') update.kicker = body.kicker.trim();
    if (typeof body.title === 'string' && body.title.trim()) update.title = body.title.trim();
    if (typeof body.text === 'string') update.text = body.text.trim();
    if (Array.isArray(body.highlights)) {
      update.highlights = body.highlights.map((h) => String(h).trim()).filter(Boolean);
    }
    if (typeof body.icon === 'string') update.icon = body.icon;
    if (body.photo !== undefined) {
      update.photo = body.photo?.src
        ? { src: body.photo.src, w: Number(body.photo.w) || 1280, h: Number(body.photo.h) || 960, alt: body.photo.alt || '' }
        : null;
    }
    if (body.focal !== undefined) update.focal = body.focal || undefined;
    if (body.mapNo !== undefined) update.mapNo = body.mapNo ? Number(body.mapNo) : undefined;
    if (typeof body.href === 'string') update.href = body.href.trim() || '/experiences';
    if (typeof body.active === 'boolean') update.active = body.active;
    if (body.order !== undefined) update.order = Number(body.order) || 1;

    const db = await getDb();
    const updated = await db
      .collection('facilities')
      .findOneAndUpdate({ id }, { $set: update }, { returnDocument: 'after' });

    if (!updated) {
      return NextResponse.json({ error: 'Facility not found.' }, { status: 404 });
    }
    revalidatePath('/', 'layout');
    const { _id, ...facility } = updated;
    void _id;
    return NextResponse.json({ facility });
  } catch (err) {
    console.error('Update facility error:', err);
    return NextResponse.json({ error: 'Unable to update facility.' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  const { id } = await context.params;
  const db = await getDb();
  await db.collection('facilities').deleteOne({ id });
  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
