'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { CalendarPlus, Check, Lock, Search, Trash2, X } from 'lucide-react';
import { countNights, formatReadableDate, isValidIsoDate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';
import type { BookingDoc, BookingSource, BookingStatus, RoomDoc } from '@/lib/types';
import BookingCalendar from '../BookingCalendar';

interface BookingsPanelProps {
  rooms: RoomDoc[];
  bookings: BookingDoc[];
  onRefresh: () => Promise<void>;
  onToast: (msg: string, type?: 'ok' | 'err') => void;
  selectedBooking: BookingDoc | null;
  setSelectedBooking: (b: BookingDoc | null) => void;
}

export default function BookingsPanel({
  rooms,
  bookings,
  onRefresh,
  onToast,
  selectedBooking,
  setSelectedBooking,
}: BookingsPanelProps) {
  const [calendarRoomId, setCalendarRoomId] = useState<string>('all');
  const [formRoomIds, setFormRoomIds] = useState<string[]>(rooms[0] ? [rooms[0].id] : []);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  // Create form state
  const [formType, setFormType] = useState<'confirmed' | 'pending' | 'blocked'>('confirmed');
  const [formSource, setFormSource] = useState<BookingSource>('admin');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guests, setGuests] = useState('2');
  const [adminNotes, setAdminNotes] = useState('');
  const [creating, setCreating] = useState(false);

  // Table filters
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [roomFilter, setRoomFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Edit modal state
  const [editStatus, setEditStatus] = useState<BookingStatus>('confirmed');
  const [editRoomIds, setEditRoomIds] = useState<string[]>([]);
  const [editCheckIn, setEditCheckIn] = useState('');
  const [editCheckOut, setEditCheckOut] = useState('');
  const [editGuests, setEditGuests] = useState('2');
  const [editNotes, setEditNotes] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  function openBookingModal(b: BookingDoc) {
    setSelectedBooking(b);
    setEditStatus(b.status);
    setEditRoomIds(b.roomIds && b.roomIds.length > 0 ? b.roomIds : [b.roomId]);
    setEditCheckIn(b.checkIn);
    setEditCheckOut(b.checkOut);
    setEditGuests(String(b.guests || 1));
    setEditNotes(b.adminNotes || '');
    setEditPrice(b.totalPrice !== null ? String(b.totalPrice) : '');
  }

  function toggleFormRoom(id: string) {
    setFormRoomIds((prev) => {
      if (prev.includes(id)) {
        return prev.length === 1 ? prev : prev.filter((x) => x !== id);
      }
      return [...prev, id];
    });
    setCalendarRoomId('');
  }

  function selectWholeResortForForm() {
    const activeIds = rooms.filter((r) => r.active).map((r) => r.id);
    setFormRoomIds(activeIds);
    setCalendarRoomId('');
  }

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (roomFilter !== 'all') {
        const ids = b.roomIds && b.roomIds.length > 0 ? b.roomIds : [b.roomId];
        if (!ids.includes(roomFilter)) return false;
      }
      if (q) {
        const hay = `${b.bookingRef} ${b.guestName} ${b.guestEmail} ${b.guestPhone} ${b.roomName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bookings, statusFilter, roomFilter, searchQuery]);

  async function handleCreateBooking(e: FormEvent) {
    e.preventDefault();
    if (formRoomIds.length === 0 || !isValidIsoDate(checkIn) || !isValidIsoDate(checkOut)) {
      onToast('Select at least one property and valid check-in / check-out dates.', 'err');
      return;
    }
    if (formType !== 'blocked' && !guestName.trim()) {
      onToast('Guest name is required.', 'err');
      return;
    }

    const activeIds = rooms.filter((r) => r.active).map((r) => r.id);
    const isWhole = activeIds.length > 1 && activeIds.every((id) => formRoomIds.includes(id));

    setCreating(true);
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomIds: formRoomIds,
          isWholeResort: isWhole,
          checkIn,
          checkOut,
          guests: formType === 'blocked' ? 0 : Number(guests) || 2,
          guestName: formType === 'blocked' ? guestName.trim() || 'Blocked Dates' : guestName.trim(),
          guestPhone: guestPhone.trim(),
          guestEmail: guestEmail.trim(),
          adminNotes: adminNotes.trim(),
          status: formType,
          source: formType === 'blocked' ? 'maintenance' : formSource,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || 'Could not create booking.', 'err');
        return;
      }
      onToast(
        formType === 'blocked'
          ? `Dates blocked (${data.booking.checkIn} to ${data.booking.checkOut}).`
          : `Booking ${data.booking.bookingRef} created.`,
        'ok'
      );
      setCheckIn('');
      setCheckOut('');
      setGuestName('');
      setGuestPhone('');
      setGuestEmail('');
      setAdminNotes('');
      await onRefresh();
    } catch {
      onToast('Network error while creating booking.', 'err');
    } finally {
      setCreating(false);
    }
  }

  async function handleUpdateBooking(e: FormEvent) {
    e.preventDefault();
    if (!selectedBooking?._id) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/admin/bookings/${selectedBooking._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          roomIds: editRoomIds,
          checkIn: editCheckIn,
          checkOut: editCheckOut,
          guests: Number(editGuests) || 1,
          adminNotes: editNotes,
          totalPrice: editPrice.trim() === '' ? null : Number(editPrice),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || 'Update failed.', 'err');
        return;
      }
      onToast(`Booking ${data.booking.bookingRef} updated.`, 'ok');
      setSelectedBooking(null);
      await onRefresh();
    } catch {
      onToast('Network error while updating booking.', 'err');
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleDeleteBooking(id: string) {
    if (!window.confirm('Delete this booking record and free its dates?')) return;
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        onToast('Unable to delete booking.', 'err');
        return;
      }
      onToast('Booking deleted.', 'ok');
      setSelectedBooking(null);
      await onRefresh();
    } catch {
      onToast('Network error while deleting booking.', 'err');
    }
  }

  const nights = isValidIsoDate(checkIn) && isValidIsoDate(checkOut) ? countNights(checkIn, checkOut) : 0;

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-8">
          <BookingCalendar
            mode="admin"
            showAllRoomsOption
            allowPastDates
            rooms={rooms}
            selectedRoomId={calendarRoomId}
            onRoomChange={(rid) => {
              setCalendarRoomId(rid);
              if (rid === 'all') {
                setCheckIn('');
                setCheckOut('');
              } else if (rid) {
                setFormRoomIds([rid]);
              }
            }}
            selectedRoomIds={calendarRoomId === 'all' ? [] : formRoomIds}
            onRoomsChange={(ids) => {
              if (ids.length === 0) {
                setCalendarRoomId('all');
              } else {
                setCalendarRoomId('');
                setFormRoomIds(ids);
              }
            }}
            slots={bookings}
            checkIn={checkIn}
            checkOut={checkOut}
            onSelectRange={(ci, co) => {
              setCheckIn(ci);
              setCheckOut(co);
            }}
            onBookingClick={openBookingModal}
          />
        </div>

        {/* Manual Booking / Block Dates Form */}
        <form
          onSubmit={handleCreateBooking}
          className="h-fit rounded-2xl border border-forest/15 bg-[#fffdf8] p-5 shadow-[0_24px_60px_-42px_rgba(18,52,42,0.45)] xl:col-span-4"
        >
          <div className="flex items-center gap-2 border-b border-forest/10 pb-3">
            <CalendarPlus className="h-5 w-5 text-forest" />
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">New booking or block</h2>
          </div>

          <div className="mt-4 grid gap-3.5">
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-mist p-1">
              {(
                [
                  { id: 'confirmed', label: 'Confirmed' },
                  { id: 'pending', label: 'Pending' },
                  { id: 'blocked', label: 'Block' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFormType(t.id)}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                    formType === t.id ? 'bg-forest text-cream shadow-sm' : 'text-forest-deep hover:bg-paper'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-moss">Properties</span>
                <button
                  type="button"
                  onClick={selectWholeResortForForm}
                  className="text-xs font-semibold text-forest hover:underline"
                >
                  Entire Resort
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {rooms.map((r) => {
                  const selected = formRoomIds.includes(r.id);
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => toggleFormRoom(r.id)}
                      className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                        selected ? 'border-forest bg-mist text-forest-deep' : 'border-forest/15 bg-paper text-ink/70'
                      }`}
                    >
                      <span className="truncate">{r.name}</span>
                      {selected && <Check className="h-3.5 w-3.5 shrink-0 text-forest" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Check-in</label>
                <input
                  type="date"
                  className="field !min-h-10 !py-2 text-sm"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Check-out</label>
                <input
                  type="date"
                  className="field !min-h-10 !py-2 text-sm"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            {nights > 0 && (
              <p className="rounded-lg bg-mist px-3 py-1.5 text-xs font-semibold text-forest">
                {nights} {nights === 1 ? 'night' : 'nights'} ({formatReadableDate(checkIn)} to {formatReadableDate(checkOut)})
              </p>
            )}

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">
                {formType === 'blocked' ? 'Block Label' : 'Guest Name *'}
              </label>
              <input
                className="field !min-h-10 !py-2 text-sm"
                placeholder={formType === 'blocked' ? 'Maintenance / Owner stay' : 'Full name'}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>

            {formType !== 'blocked' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Guests</label>
                    <input
                      type="number"
                      min={1}
                      max={40}
                      className="field !min-h-10 !py-2 text-sm"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Source</label>
                    <select
                      className="field !min-h-10 !py-2 text-sm"
                      value={formSource}
                      onChange={(e) => setFormSource(e.target.value as BookingSource)}
                    >
                      <option value="admin">Direct / Phone</option>
                      <option value="whatsapp">WhatsApp</option>
                      <option value="booking_com">Booking.com</option>
                      <option value="walk_in">Walk-in</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Phone</label>
                    <input
                      className="field !min-h-10 !py-2 text-sm"
                      placeholder="+94 ..."
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Email</label>
                    <input
                      type="email"
                      className="field !min-h-10 !py-2 text-sm"
                      placeholder="guest@..."
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Notes</label>
              <textarea
                rows={2}
                className="field !py-2 text-sm"
                placeholder="Notes or payment details"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
              />
            </div>

            <button type="submit" disabled={creating} className="btn btn-primary w-full disabled:opacity-60">
              {formType === 'blocked' ? <Lock className="h-4 w-4" /> : <CalendarPlus className="h-4 w-4" />}
              {creating ? 'Saving…' : formType === 'blocked' ? 'Block Dates' : 'Create Manual Booking'}
            </button>
          </div>
        </form>
      </div>

      {/* Bookings List (Responsive Cards on Mobile + Table on Desktop) */}
      <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-4 sm:p-5">
        <div className="flex flex-col gap-3 border-b border-forest/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">Bookings &amp; Blocks</h2>
            <p className="text-xs text-ink/60">{filteredBookings.length} records</p>
          </div>

          <div className="grid gap-2 sm:flex sm:flex-wrap sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45" />
              <input
                className="field !min-h-10 !pl-9 !py-1.5 text-sm"
                placeholder="Search guest, ref, phone"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <select
                className="field !min-h-10 !py-1.5 text-sm"
                value={roomFilter}
                onChange={(e) => setRoomFilter(e.target.value)}
              >
                <option value="all">All properties</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <select
                className="field !min-h-10 !py-1.5 text-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
              >
                <option value="all">All statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="blocked">Blocked</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="mt-4 grid gap-3 md:hidden">
          {filteredBookings.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink/55">No bookings found.</p>
          ) : (
            filteredBookings.map((b) => (
              <div key={b._id} className="rounded-xl border border-forest/12 bg-paper p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-semibold text-moss">{b.bookingRef}</span>
                    <h3 className="font-semibold text-forest-deep">{b.guestName}</h3>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                      b.status === 'confirmed'
                        ? 'bg-forest/15 text-forest'
                        : b.status === 'pending'
                          ? 'bg-lantern/30 text-[#92400e]'
                          : b.status === 'blocked'
                            ? 'bg-stone/15 text-stone'
                            : 'bg-[#f7e9e6] text-[#a33a2b]'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-forest">{b.roomName}</p>
                <p className="mt-1 text-xs text-ink/65">
                  {formatReadableDate(b.checkIn)} to {formatReadableDate(b.checkOut)} ({b.nights} nt)
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-forest/10 pt-2.5">
                  <span className="text-xs text-ink/60">{b.guestPhone || b.guestEmail || 'No contact'}</span>
                  <button
                    type="button"
                    onClick={() => openBookingModal(b)}
                    className="rounded-full border border-forest/25 px-3 py-1 text-xs font-semibold text-forest-deep"
                  >
                    Manage
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[740px] text-left text-sm">
            <thead>
              <tr className="border-b border-forest/15 text-xs font-bold uppercase tracking-wider text-ink/55">
                <th className="py-2.5 pr-4">Ref</th>
                <th className="py-2.5 pr-4">Guest</th>
                <th className="py-2.5 pr-4">Properties</th>
                <th className="py-2.5 pr-4">Dates</th>
                <th className="py-2.5 pr-4">Source</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-ink/55">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-mist/40">
                    <td className="py-3 pr-4 font-mono text-xs font-semibold text-forest-deep">{b.bookingRef}</td>
                    <td className="py-3 pr-4">
                      <span className="block font-semibold text-forest-deep">{b.guestName}</span>
                      <span className="text-xs text-ink/60">
                        {[b.guestPhone, b.guestEmail].filter(Boolean).join(' · ') || 'No contact info'}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-medium text-ink">{b.roomName}</td>
                    <td className="py-3 pr-4 text-xs">
                      <span className="block font-medium">
                        {formatReadableDate(b.checkIn)} to {formatReadableDate(b.checkOut)}
                      </span>
                      <span className="text-ink/60">
                        {b.nights} nt {b.guests > 0 ? `· ${b.guests} guests` : ''}
                        {b.totalPrice ? ` · ${formatMoney(b.totalPrice, b.currency)}` : ''}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-xs capitalize text-ink/70">{b.source.replace('_', '.')}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                          b.status === 'confirmed'
                            ? 'bg-forest/15 text-forest'
                            : b.status === 'pending'
                              ? 'bg-lantern/30 text-[#92400e]'
                              : b.status === 'blocked'
                                ? 'bg-stone/15 text-stone'
                                : 'bg-[#f7e9e6] text-[#a33a2b]'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openBookingModal(b)}
                        className="rounded-full border border-forest/25 px-3 py-1 text-xs font-semibold text-forest-deep hover:bg-forest hover:text-cream"
                      >
                        Edit / View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Edit Modal */}
      {selectedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-forest/15 bg-[#fffdf8] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-forest/10 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-moss">{selectedBooking.bookingRef}</span>
                <h3 className="font-serif text-3xl font-semibold text-forest-deep">{selectedBooking.guestName}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                aria-label="Close"
                className="rounded-full p-1.5 text-ink/60 hover:bg-mist"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedBooking.message && (
              <div className="mt-4 rounded-xl bg-mist p-3 text-xs leading-relaxed text-ink/80">
                <strong className="block text-forest-deep">Guest Message:</strong>
                {selectedBooking.message}
              </div>
            )}

            <form onSubmit={handleUpdateBooking} className="mt-4 grid gap-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Status</label>
                <select
                  className="field !min-h-10 !py-2 text-sm"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as BookingStatus)}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="blocked">Blocked</option>
                  <option value="cancelled">Cancelled (frees dates)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-moss">Properties</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {rooms.map((r) => {
                    const checked = editRoomIds.includes(r.id);
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() =>
                          setEditRoomIds((prev) =>
                            prev.includes(r.id) ? (prev.length === 1 ? prev : prev.filter((x) => x !== r.id)) : [...prev, r.id]
                          )
                        }
                        className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold ${
                          checked ? 'border-forest bg-mist text-forest-deep' : 'border-forest/15 bg-paper text-ink/70'
                        }`}
                      >
                        <span className="truncate">{r.name}</span>
                        {checked && <Check className="h-3.5 w-3.5 text-forest" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Check-in</label>
                  <input
                    type="date"
                    className="field !min-h-10 !py-2 text-sm"
                    value={editCheckIn}
                    onChange={(e) => setEditCheckIn(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Check-out</label>
                  <input
                    type="date"
                    className="field !min-h-10 !py-2 text-sm"
                    value={editCheckOut}
                    onChange={(e) => setEditCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Guests</label>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    className="field !min-h-10 !py-2 text-sm"
                    value={editGuests}
                    onChange={(e) => setEditGuests(e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">
                    Total Price ({selectedBooking.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    className="field !min-h-10 !py-2 text-sm"
                    placeholder="Optional"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-moss">Admin Notes</label>
                <textarea
                  rows={2}
                  className="field !py-2 text-sm"
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                />
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => selectedBooking._id && handleDeleteBooking(selectedBooking._id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#a33a2b]/35 px-4 py-2 text-xs font-semibold text-[#a33a2b] hover:bg-[#fdf1ef]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setSelectedBooking(null)} className="btn btn-ghost !min-h-10 !px-4 text-xs">
                    Close
                  </button>
                  <button type="submit" disabled={savingEdit} className="btn btn-primary !min-h-10 !px-5 text-xs">
                    {savingEdit ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
