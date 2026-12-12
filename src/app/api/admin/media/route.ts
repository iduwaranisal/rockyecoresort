import { Binary } from 'mongodb';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Image file is required.' }, { status: 400 });
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json({ error: 'Only JPG, PNG, WebP, or AVIF images are supported.' }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image must be smaller than 4 MB.' }, { status: 400 });
    }

    const buf = Buffer.from(await file.arrayBuffer());
    const db = await getDb();
    const result = await db.collection('media').insertOne({
      filename: file.name,
      contentType: file.type,
      data: new Binary(buf),
      createdAt: new Date(),
    });

    return NextResponse.json({
      id: String(result.insertedId),
      url: `/api/media/${String(result.insertedId)}`,
    });
  } catch (err) {
    console.error('Media upload error:', err);
    return NextResponse.json({ error: 'Unable to upload image.' }, { status: 500 });
  }
}
