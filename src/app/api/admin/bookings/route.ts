import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import {
  BookingConflictError,
  BookingValidationError,
  createBooking,
  listAdminBookings,
} from '@/lib/bookings';
import type { BookingSource, BookingStatus } from '@/lib/types';

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const sp = request.nextUrl.searchParams;
    const bookings = await listAdminBookings({
      roomId: sp.get('roomId') || undefined,
      status: sp.get('status') || undefined,
      from: sp.get('from') || undefined,
      to: sp.get('to') || undefined,
      q: sp.get('q') || undefined,
    });
    return NextResponse.json({ bookings }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('Admin list bookings error:', err);
    return NextResponse.json({ error: 'Unable to load bookings.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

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
      adminNotes?: string;
      status?: BookingStatus;
      source?: BookingSource;
      totalPrice?: number | null;
    };

    const status: BookingStatus =
      body.status && ['pending', 'confirmed', 'blocked'].includes(body.status) ? body.status : 'confirmed';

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
      adminNotes: String(body.adminNotes ?? ''),
      status,
      source: body.source ?? (status === 'blocked' ? 'maintenance' : 'admin'),
      allowPastDates: true,
      totalPrice: typeof body.totalPrice === 'number' ? body.totalPrice : undefined,
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (err) {
    if (err instanceof BookingConflictError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    if (err instanceof BookingValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error('Admin create booking error:', err);
    return NextResponse.json({ error: 'Unable to create booking.' }, { status: 500 });
  }
}
