import { NextResponse, type NextRequest } from 'next/server';
import { getPublicAvailability } from '@/lib/bookings';
import { getRooms, getSiteConfig } from '@/lib/resort-data';

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const roomId = sp.get('roomId') || undefined;
    const from = sp.get('from') || undefined;
    const to = sp.get('to') || undefined;

    const [slots, rooms, siteConfig] = await Promise.all([
      getPublicAvailability({ roomId, from, to }),
      getRooms(),
      getSiteConfig(),
    ]);

    return NextResponse.json(
      {
        slots,
        rooms,
        checkInTime: siteConfig.checkInTime,
        checkOutTime: siteConfig.checkOutTime,
        bookingNotice: siteConfig.bookingNotice,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Availability error:', err);
    return NextResponse.json({ error: 'Unable to load availability.' }, { status: 500 });
  }
}
