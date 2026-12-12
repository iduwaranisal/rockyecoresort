import { NextResponse } from 'next/server';
import { getExperiences, getFacilities, getGallery, getRooms, getSiteConfig } from '@/lib/resort-data';

export async function GET() {
  try {
    const [siteConfig, rooms, experiences, facilities, gallery] = await Promise.all([
      getSiteConfig(),
      getRooms(),
      getExperiences(),
      getFacilities(),
      getGallery(),
    ]);
    return NextResponse.json(
      { siteConfig, rooms, experiences, facilities, gallery },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Resort data error:', err);
    return NextResponse.json({ error: 'Unable to load resort data.' }, { status: 500 });
  }
}
