import { redirect } from 'next/navigation';
import AdminDashboard from '@/components/admin/AdminDashboard';
import { getAdminSession } from '@/lib/auth';
import { listAdminBookings } from '@/lib/bookings';
import { todayIso } from '@/lib/dates';
import { getDb } from '@/lib/mongodb';
import { getExperiences, getFacilities, getGallery, getRooms, getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const [bookings, rooms, experiences, facilities, gallery, siteConfig] = await Promise.all([
    listAdminBookings({}),
    getRooms({ includeInactive: true }),
    getExperiences({ includeInactive: true }),
    getFacilities({ includeInactive: true }),
    getGallery({ includeInactive: true }),
    getSiteConfig(),
  ]);

  const db = await getDb();
  const monthPrefix = todayIso().slice(0, 7);
  const monthNights = await db.collection('booking_nights').countDocuments({
    date: { $regex: `^${monthPrefix}` },
    status: { $in: ['confirmed', 'pending'] },
  });

  const revenueByCurrency: Record<string, number> = {};
  for (const b of bookings) {
    if (b.status === 'confirmed' && typeof b.totalPrice === 'number') {
      revenueByCurrency[b.currency] = (revenueByCurrency[b.currency] || 0) + b.totalPrice;
    }
  }

  const stats = {
    totalBookings: bookings.filter((b) => b.status !== 'blocked').length,
    pendingBookings: bookings.filter((b) => b.status === 'pending').length,
    confirmedBookings: bookings.filter((b) => b.status === 'confirmed').length,
    blockedBookings: bookings.filter((b) => b.status === 'blocked').length,
    activeRooms: rooms.filter((r) => r.active).length,
    monthNights,
    revenueByCurrency,
  };

  return (
    <AdminDashboard
      username={session.sub}
      initialStats={stats}
      initialBookings={bookings}
      initialRooms={rooms}
      initialExperiences={experiences}
      initialFacilities={facilities}
      initialGallery={gallery}
      initialSiteConfig={siteConfig}
    />
  );
}
