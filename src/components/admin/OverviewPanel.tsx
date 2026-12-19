'use client';

import { BedDouble, CalendarCheck, CalendarPlus, Check, Clock, DollarSign, Lock, X } from 'lucide-react';
import { formatReadableDate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';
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
          .map(([cur, amt]) => formatMoney(amt, cur))
          .join(' + ')
      : formatMoney(0);

  const cards = [
    { label: 'Pending requests', value: stats?.pendingBookings ?? 0, sub: 'Waiting for you', icon: Clock },
    {
      label: 'Confirmed',
      value: stats?.confirmedBookings ?? 0,
      sub: `${stats?.monthNights ?? 0} nights held this month`,
      icon: CalendarCheck,
    },
    {
      label: 'Stays',
      value: stats?.activeRooms ?? rooms.filter((r) => r.active).length,
      sub: `${rooms.filter((r) => r.temporarilyUnavailable).length} unavailable`,
      icon: BedDouble,
    },
    { label: 'Revenue', value: revenueText, sub: 'Confirmed bookings', icon: DollarSign },
  ];

  return (
    <div className="grid grid-cols-1 gap-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card-surface p-5">
            <p className="flex items-center gap-2 text-sm font-medium text-ink/60">
              <c.icon className="h-4 w-4 text-forest" aria-hidden="true" />
              {c.label}
            </p>
            <p className="mt-2 truncate text-2xl font-bold tracking-tight text-ink">{c.value}</p>
            <p className="mt-0.5 text-xs text-ink/55">{c.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-forest/12 bg-[#fffdf8] p-4 sm:p-5 lg:col-span-6">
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
                <li key={b._id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <button type="button" onClick={() => onInspectBooking(b)} className="min-w-0 w-full flex-1 text-left hover:underline">
                    <span className="block break-words font-semibold text-forest-deep">
                      {b.guestName} · <span className="text-forest">{b.roomName}</span>
                    </span>
                    <span className="mt-0.5 block break-words text-xs text-ink/65">
                      {formatReadableDate(b.checkIn)} to {formatReadableDate(b.checkOut)} ({b.nights} nt · {b.guests} guests) ·{' '}
                      {b.bookingRef}
                    </span>
                  </button>
                  <div className="flex shrink-0 items-center gap-2">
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

        <div className="min-w-0 overflow-hidden rounded-2xl border border-forest/12 bg-[#fffdf8] p-4 sm:p-5 lg:col-span-6">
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
