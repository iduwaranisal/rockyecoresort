import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import { getExperiences } from '@/lib/resort-data';
import type { ExperienceDoc } from '@/lib/types';

function slugify(str: string): string {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function GET() {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;
  const experiences = await getExperiences({ includeInactive: true });
  return NextResponse.json({ experiences });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const body = (await request.json()) as Partial<ExperienceDoc>;
    if (!body.title?.trim()) {
      return NextResponse.json({ error: 'Title is required.' }, { status: 400 });
    }
    const id = body.id?.trim() ? slugify(body.id) : slugify(body.title) || `exp-${Date.now()}`;
    const db = await getDb();
    const existing = await db.collection('experiences').findOne({ id });
    if (existing) {
      return NextResponse.json({ error: `Experience "${id}" already exists.` }, { status: 409 });
    }

    const doc: ExperienceDoc = {
      id,
      title: body.title.trim(),
      kicker: body.kicker?.trim() || 'Experience',
      text: body.text?.trim() || '',
      icon: body.icon || 'sparkles',
      photo: body.photo?.src
        ? { src: body.photo.src, w: Number(body.photo.w) || 1280, h: Number(body.photo.h) || 960, alt: body.photo.alt || body.title.trim() }
        : null,
      featured: Boolean(body.featured && body.photo?.src),
      active: body.active !== false,
      order: Number(body.order) || 99,
    };

    await db.collection('experiences').insertOne(doc);
    revalidatePath('/', 'layout');
    return NextResponse.json({ experience: doc }, { status: 201 });
  } catch (err) {
    console.error('Create experience error:', err);
    return NextResponse.json({ error: 'Unable to create experience.' }, { status: 500 });
  }
}
