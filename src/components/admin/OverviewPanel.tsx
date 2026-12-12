'use client';

import { BedDouble, CalendarCheck, CalendarPlus, Check, Clock, DollarSign, Lock, X } from 'lucide-react';
import { formatReadableDate } from '@/lib/dates';
import type { BookingDoc, RoomDoc } from '@/lib/types';

export interface OverviewStats {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  blockedBookings: number;
  activeRooms: number;
  monthNights: number;
  revenueByCurrency: Record<string, number>;
}

interface OverviewPanelProps {
  stats: OverviewStats | null;
  bookings: BookingDoc[];
  rooms: RoomDoc[];
  onQuickStatus: (id: string, status: 'confirmed' | 'cancelled') => Promise<void>;
  onOpenCalendar: () => void;
  onInspectBooking: (booking: BookingDoc) => void;
}

export default function OverviewPanel({
  stats,
  bookings,
  rooms,
  onQuickStatus,
  onOpenCalendar,
  onInspectBooking,
}: OverviewPanelProps) {
  const pendingList = bookings.filter((b) => b.status === 'pending');
  const upcomingList = bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending').slice(0, 8);

  const revenueText =
    stats && Object.keys(stats.revenueByCurrency).length > 0
      ? Object.entries(stats.revenueByCurrency)
          .map(([cur, amt]) => `${cur} ${amt.toLocaleString()}`)
          .join(' + ')
      : 'No priced stays';

  const cards = [
    {
      label: 'Pending',
      value: stats?.pendingBookings ?? 0,
      sub: 'Awaiting review',
      icon: Clock,
      accent: 'bg-lantern/20 text-[#92400e]',
    },
    {
      label: 'Confirmed',
      value: stats?.confirmedBookings ?? 0,
      sub: `${stats?.monthNights ?? 0} nights this month`,
      icon: CalendarCheck,
      accent: 'bg-forest/15 text-forest',
    },
    {
      label: 'Properties',
      value: stats?.activeRooms ?? rooms.filter((r) => r.active && !r.temporarilyUnavailable).length,
      sub: `${rooms.filter((r) => r.temporarilyUnavailable).length} temp. unavailable`,
      icon: BedDouble,
      accent: 'bg-moss/15 text-moss',
    },
    {
      label: 'Revenue',
      value: revenueText,
      sub: 'Confirmed bookings',
      icon: DollarSign,
      accent: 'bg-forest-deep text-lantern',
    },
  ];

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-forest/12 bg-[#fffdf8] p-5 shadow-[0_14px_40px_-30px_rgba(18,52,42,0.5)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/55">{c.label}</p>
                <p className="mt-2 truncate font-serif text-3xl font-semibold text-forest-deep">{c.value}</p>
                <p className="mt-1 text-xs text-ink/60">{c.sub}</p>
              </div>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${c.accent}`}>
                <c.icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-forest/12 bg-[#fffdf8] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest/10 pb-3">
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Pending Requests</h2>
            <button
              type="button"
              onClick={onOpenCalendar}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              Manual Booking
            </button>
          </div>

          {pendingList.length === 0 ? (
            <div className="py-10 text-center text-sm text-ink/55">No pending requests.</div>
          ) : (
            <ul className="mt-3 divide-y divide-forest/10">
              {pendingList.map((b) => (
                <li key={b._id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <button type="button" onClick={() => onInspectBooking(b)} className="min-w-0 flex-1 text-left hover:underline">
                    <span className="block truncate font-semibold text-forest-deep">
                      {b.guestName} · <span className="text-forest">{b.roomName}</span>
                    </span>
                    <span className="block text-xs text-ink/65">
                      {formatReadableDate(b.checkIn)} to {formatReadableDate(b.checkOut)} ({b.nights} nt · {b.guests} guests) ·{' '}
                      {b.bookingRef}
                    </span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => b._id && onQuickStatus(b._id, 'confirmed')}
                      className="inline-flex items-center gap-1 rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-cream hover:bg-forest-deep"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => b._id && onQuickStatus(b._id, 'cancelled')}
                      className="inline-flex items-center gap-1 rounded-full border border-[#a33a2b]/30 px-3 py-1.5 text-xs font-semibold text-[#a33a2b] hover:bg-[#fdf1ef]"
                    >
                      <X className="h-3.5 w-3.5" />
                      Decline
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-forest/12 bg-[#fffdf8] p-5 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-forest/10 pb-3">
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Upcoming Stays</h2>
            <button type="button" onClick={onOpenCalendar} className="text-xs font-semibold text-forest hover:underline">
              Open calendar
            </button>
          </div>

          {upcomingList.length === 0 ? (
            <div className="py-10 text-center text-sm text-ink/55">No upcoming stays.</div>
          ) : (
            <ul className="mt-3 divide-y divide-forest/10">
              {upcomingList.map((b) => (
                <li key={b._id} className="py-2.5">
                  <button
                    type="button"
                    onClick={() => onInspectBooking(b)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-mist/50"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 truncate font-semibold text-forest-deep">
                        {b.status === 'blocked' && <Lock className="h-3.5 w-3.5 text-stone" />}
                        {b.guestName}
                      </span>
                      <span className="block truncate text-xs text-ink/65">
                        {b.roomName} · {formatReadableDate(b.checkIn)} to {formatReadableDate(b.checkOut)}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        b.status === 'confirmed'
                          ? 'bg-forest/15 text-forest'
                          : b.status === 'pending'
                            ? 'bg-lantern/30 text-[#92400e]'
                            : 'bg-stone/15 text-stone'
                      }`}
                    >
                      {b.status}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
