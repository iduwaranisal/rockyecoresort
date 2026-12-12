import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { getDb } from '@/lib/mongodb';
import { getSiteConfig } from '@/lib/resort-data';
import type { SiteConfigDoc } from '@/lib/types';

export async function GET() {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;
  const config = await getSiteConfig();
  return NextResponse.json({ config });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const body = (await request.json()) as Partial<SiteConfigDoc>;
    const current = await getSiteConfig();

    const phone = typeof body.phone === 'string' ? body.phone.trim() : current.phone;
    const phoneDigits =
      typeof body.phoneDigits === 'string' && body.phoneDigits.trim()
        ? body.phoneDigits.replace(/\D/g, '')
        : phone.replace(/\D/g, '');

    const merged: SiteConfigDoc = {
      ...current,
      ...body,
      _id: 'main',
      phone,
      phoneDigits,
      address: body.address ? { ...current.address, ...body.address } : current.address,
      geo: body.geo ? { ...current.geo, ...body.geo } : current.geo,
      heroSlides: Array.isArray(body.heroSlides) ? body.heroSlides : current.heroSlides,
      heroStats: Array.isArray(body.heroStats) ? body.heroStats : current.heroStats,
      faqs: Array.isArray(body.faqs) ? body.faqs : current.faqs,
    };

    const db = await getDb();
    await db
      .collection('site_config')
      .updateOne({ _id: 'main' as never }, { $set: { ...merged, updatedAt: new Date() } }, { upsert: true });

    revalidatePath('/', 'layout');
    return NextResponse.json({ config: merged });
  } catch (err) {
    console.error('Update site config error:', err);
    return NextResponse.json({ error: 'Unable to update site settings.' }, { status: 500 });
  }
}
