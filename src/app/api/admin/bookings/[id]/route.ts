import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import {
  BookingConflictError,
  BookingValidationError,
  deleteAdminBooking,
  updateAdminBooking,
} from '@/lib/bookings';

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const booking = await updateAdminBooking(id, body);
    return NextResponse.json({ booking });
  } catch (err) {
    if (err instanceof BookingConflictError) {
      return NextResponse.json({ error: err.message }, { status: 409 });
    }
    if (err instanceof BookingValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error('Admin update booking error:', err);
    return NextResponse.json({ error: 'Unable to update booking.' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    const { id } = await context.params;
    await deleteAdminBooking(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof BookingValidationError) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error('Admin delete booking error:', err);
    return NextResponse.json({ error: 'Unable to delete booking.' }, { status: 500 });
  }
}
