import { NextResponse } from 'next/server';
import { BookingConflictError, BookingValidationError, createBooking } from '@/lib/bookings';
import { isRateLimited } from '@/lib/rate-limit';

export async function POST(request: Request) {
  if (isRateLimited(request, 'booking', 6, 10 * 60_000)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes or message us on WhatsApp.' },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as {
      roomId?: string;
      roomIds?: string[];
      isWholeResort?: boolean;
      checkIn?: string;
      checkOut?: string;
      guests?: number;
      guestName?: string;
      guestEmail?: string;
      guestPhone?: string;
      message?: string;
    };

    const booking = await createBooking({
      roomId: body.roomId ? String(body.roomId) : undefined,
      roomIds: Array.isArray(body.roomIds) ? body.roomIds.map(String) : undefined,
      isWholeResort: Boolean(body.isWholeResort),
      checkIn: String(body.checkIn ?? ''),
      checkOut: String(body.checkOut ?? ''),
      guests: Number(body.guests ?? 2),
      guestName: String(body.guestName ?? ''),
      guestEmail: String(body.guestEmail ?? ''),
      guestPhone: String(body.guestPhone ?? ''),
      message: String(body.message ?? ''),
      status: 'pending',
      source: 'website',
    });

    return NextResponse.json(
      {
        booking: {
          bookingRef: booking.bookingRef,
          roomId: booking.roomId,
          roomIds: booking.roomIds,
          roomName: booking.roomName,
          isWholeResort: booking.isWholeResort,
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          nights: booking.nights,
          guests: booking.guests,
          status: booking.status,
          totalPrice: booking.totalPrice,
          currency: booking.currency,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof BookingConflictError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    if (err instanceof BookingValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error('Create booking error:', err);
    return NextResponse.json({ error: 'Unable to create booking. Please try again.' }, { status: 500 });
  }
}
