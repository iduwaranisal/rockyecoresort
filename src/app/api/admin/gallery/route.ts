import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import { getGallery } from '@/lib/resort-data';
import type { GalleryDoc } from '@/lib/types';

export async function GET() {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;
  const gallery = await getGallery({ includeInactive: true });
  return NextResponse.json({ gallery });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const body = (await request.json()) as Partial<GalleryDoc>;
    if (!body.src?.trim()) {
      return NextResponse.json({ error: 'Image URL or upload is required.' }, { status: 400 });
    }
    const id = body.id?.trim() || `photo-${Date.now()}`;
    const doc: GalleryDoc = {
      id,
      src: body.src.trim(),
      w: Number(body.w) || 1280,
      h: Number(body.h) || 960,
      alt: body.alt?.trim() || body.caption?.trim() || 'Rocky Life Eco Resort photograph',
      category: body.category || 'grounds',
      caption: body.caption?.trim() || 'Resort grounds',
      active: body.active !== false,
      order: Number(body.order) || 99,
    };

    const db = await getDb();
    await db.collection('gallery').insertOne(doc);
    revalidatePath('/', 'layout');
    return NextResponse.json({ photo: doc }, { status: 201 });
  } catch (err) {
    console.error('Create gallery photo error:', err);
    return NextResponse.json({ error: 'Unable to add gallery photo.' }, { status: 500 });
  }
}
