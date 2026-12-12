import { NextResponse, type NextRequest } from 'next/server';
import { getBookingByRef } from '@/lib/bookings';
import { isRateLimited } from '@/lib/rate-limit';

export async function GET(request: NextRequest) {
  if (isRateLimited(request, 'lookup', 20, 10 * 60_000)) {
    return NextResponse.json({ error: 'Too many requests. Please try again shortly.' }, { status: 429 });
  }

  const ref = request.nextUrl.searchParams.get('ref')?.trim();
  if (!ref) {
    return NextResponse.json({ error: 'Booking reference is required.' }, { status: 400 });
  }
  try {
    const booking = await getBookingByRef(ref);
    if (!booking) {
      return NextResponse.json({ error: 'No booking found with that reference.' }, { status: 404 });
    }
    return NextResponse.json({
      booking: {
        bookingRef: booking.bookingRef,
        roomName: booking.roomName,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        nights: booking.nights,
        guests: booking.guests,
        status: booking.status,
        totalPrice: booking.totalPrice,
        currency: booking.currency,
      },
    });
  } catch (err) {
    console.error('Lookup booking error:', err);
    return NextResponse.json({ error: 'Unable to look up booking.' }, { status: 500 });
  }
}
