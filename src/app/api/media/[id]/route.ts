import { ObjectId, type Binary } from 'mongodb';
import { NextResponse, type NextRequest } from 'next/server';
import { getDb } from '@/lib/mongodb';

export async function GET(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    if (!ObjectId.isValid(id)) {
      return new NextResponse('Not found', { status: 404 });
    }
    const db = await getDb();
    const doc = await db.collection('media').findOne({ _id: new ObjectId(id) });
    if (!doc || !doc.data) {
      return new NextResponse('Not found', { status: 404 });
    }

    const bin = doc.data as Binary;
    const buffer = Buffer.isBuffer(bin) ? bin : Buffer.from(bin.buffer);
    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': String(doc.contentType || 'image/jpeg'),
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    console.error('Media fetch error:', err);
    return new NextResponse('Internal error', { status: 500 });
  }
}
