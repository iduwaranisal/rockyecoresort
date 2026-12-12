import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import type { ExperienceDoc } from '@/lib/types';

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<ExperienceDoc>;
    const update: Record<string, unknown> = {};

    if (typeof body.title === 'string' && body.title.trim()) update.title = body.title.trim();
    if (typeof body.kicker === 'string') update.kicker = body.kicker.trim();
    if (typeof body.text === 'string') update.text = body.text.trim();
    if (typeof body.icon === 'string') update.icon = body.icon;
    if (body.photo !== undefined) {
      update.photo = body.photo?.src
        ? { src: body.photo.src, w: Number(body.photo.w) || 1280, h: Number(body.photo.h) || 960, alt: body.photo.alt || '' }
        : null;
    }
    if (typeof body.featured === 'boolean') update.featured = body.featured;
    if (typeof body.active === 'boolean') update.active = body.active;
    if (body.order !== undefined) update.order = Number(body.order) || 1;

    const db = await getDb();
    const updated = await db
      .collection('experiences')
      .findOneAndUpdate({ id }, { $set: update }, { returnDocument: 'after' });

    if (!updated) {
      return NextResponse.json({ error: 'Experience not found.' }, { status: 404 });
    }
    revalidatePath('/', 'layout');
    const { _id, ...experience } = updated;
    void _id;
    return NextResponse.json({ experience });
  } catch (err) {
    console.error('Update experience error:', err);
    return NextResponse.json({ error: 'Unable to update experience.' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  const { id } = await context.params;
  const db = await getDb();
  await db.collection('experiences').deleteOne({ id });
  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
