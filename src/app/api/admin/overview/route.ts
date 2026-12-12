import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { todayIso } from '@/lib/dates';
import { getDb } from '@/lib/mongodb';
import { ensureSeeded } from '@/lib/seed';

export async function GET() {
  const auth = await requireAdmin();
  if ('response' in auth) return auth.response;

  try {
    await ensureSeeded();
    const db = await getDb();
    const today = todayIso();
    const monthPrefix = today.slice(0, 7); // YYYY-MM

    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      blockedBookings,
      activeRooms,
      monthNights,
      upcomingArrivals,
      confirmedWithPrice,
    ] = await Promise.all([
      db.collection('bookings').countDocuments({ status: { $ne: 'blocked' } }),
      db.collection('bookings').countDocuments({ status: 'pending' }),
      db.collection('bookings').countDocuments({ status: 'confirmed' }),
      db.collection('bookings').countDocuments({ status: 'blocked' }),
      db.collection('rooms').countDocuments({ active: true }),
      db.collection('booking_nights').countDocuments({
        date: { $regex: `^${monthPrefix}` },
        status: { $in: ['confirmed', 'pending'] },
      }),
      db
        .collection('bookings')
        .find({ status: { $in: ['pending', 'confirmed'] }, checkOut: { $gte: today } })
        .sort({ checkIn: 1 })
        .limit(8)
        .toArray(),
      db
        .collection('bookings')
        .find({ status: 'confirmed', totalPrice: { $type: 'number' } }, { projection: { totalPrice: 1, currency: 1 } })
        .toArray(),
    ]);

    const revenueByCurrency: Record<string, number> = {};
    for (const row of confirmedWithPrice) {
      const cur = String(row.currency || 'USD');
      revenueByCurrency[cur] = (revenueByCurrency[cur] || 0) + Number(row.totalPrice || 0);
    }

    return NextResponse.json({
      stats: {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        blockedBookings,
        activeRooms,
        monthNights,
        revenueByCurrency,
      },
      upcomingArrivals: upcomingArrivals.map((d) => ({
        _id: String(d._id),
        bookingRef: d.bookingRef,
        roomId: d.roomId,
        roomName: d.roomName,
        checkIn: d.checkIn,
        checkOut: d.checkOut,
        nights: d.nights,
        guests: d.guests,
        guestName: d.guestName,
        guestPhone: d.guestPhone,
        guestEmail: d.guestEmail,
        status: d.status,
        source: d.source,
        totalPrice: d.totalPrice ?? null,
        currency: d.currency ?? 'USD',
      })),
    });
  } catch (err) {
    console.error('Admin overview error:', err);
    return NextResponse.json({ error: 'Unable to load dashboard overview.' }, { status: 500 });
  }
}
