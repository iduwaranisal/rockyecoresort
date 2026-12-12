import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import type { GalleryDoc } from '@/lib/types';

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<GalleryDoc>;
    const update: Record<string, unknown> = {};
    if (typeof body.src === 'string' && body.src.trim()) update.src = body.src.trim();
    if (typeof body.alt === 'string') update.alt = body.alt.trim();
    if (typeof body.caption === 'string') update.caption = body.caption.trim();
    if (body.category) update.category = body.category;
    if (typeof body.active === 'boolean') update.active = body.active;
    if (body.order !== undefined) update.order = Number(body.order) || 1;

    const db = await getDb();
    const updated = await db
      .collection('gallery')
      .findOneAndUpdate({ id }, { $set: update }, { returnDocument: 'after' });
    if (!updated) {
      return NextResponse.json({ error: 'Photo not found.' }, { status: 404 });
    }
    revalidatePath('/', 'layout');
    const { _id, ...photo } = updated;
    void _id;
    return NextResponse.json({ photo });
  } catch (err) {
    console.error('Update gallery error:', err);
    return NextResponse.json({ error: 'Unable to update photo.' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  const { id } = await context.params;
  const db = await getDb();
  await db.collection('gallery').deleteOne({ id });
  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
