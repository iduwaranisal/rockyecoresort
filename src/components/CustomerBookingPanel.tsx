'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CalendarCheck2, Check, CheckCircle2, Search, ShieldCheck } from 'lucide-react';
import { calculateStayTotal, countNights, formatReadableDate, isValidIsoDate } from '@/lib/dates';
import { formatMoney } from '@/lib/money';
import type { PublicBookingSlot, RoomDoc, SiteConfigDoc } from '@/lib/types';
import BookingCalendar from './BookingCalendar';
import WhatsAppIcon from './WhatsAppIcon';

interface CustomerBookingPanelProps {
  rooms: RoomDoc[];
  initialSlots: PublicBookingSlot[];
  siteConfig: Pick<
    SiteConfigDoc,
    'name' | 'phoneDigits' | 'email' | 'checkInTime' | 'checkOutTime' | 'bookingNotice'
  >;
  initialStay?: string;
}

interface ConfirmedBooking {
  bookingRef: string;
  roomId: string;
  roomIds?: string[];
  roomName: string;
  isWholeResort?: boolean;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  status: string;
  totalPrice: number | null;
  currency: string;
}

export default function CustomerBookingPanel({
  rooms,
  initialSlots,
  siteConfig,
  initialStay = '',
}: CustomerBookingPanelProps) {
  const availableRooms = useMemo(
    () => rooms.filter((r) => r.active && !r.temporarilyUnavailable),
    [rooms]
  );

  const initialSelection = useMemo(() => {
    if (initialStay === 'all' && availableRooms.length > 0) {
      return availableRooms.map((r) => r.id);
    }
    const found = availableRooms.find((r) => r.id === initialStay);
    if (found) return [found.id];
    return availableRooms[0] ? [availableRooms[0].id] : [];
  }, [availableRooms, initialStay]);

  const [selectedRoomIds, setSelectedRoomIds] = useState<string[]>(initialSelection);
  const [slots, setSlots] = useState<PublicBookingSlot[]>(initialSlots);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [confirmedGuestSummary, setConfirmedGuestSummary] = useState<{
    name: string;
    phone: string;
    email: string;
    message: string;
  } | null>(null);

  // Booking reference lookup
  const [lookupRef, setLookupRef] = useState('');
  const [lookupResult, setLookupResult] = useState<ConfirmedBooking | null>(null);
  const [lookupError, setLookupError] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);

  const selectedRooms = useMemo(
    () => availableRooms.filter((r) => selectedRoomIds.includes(r.id)),
    [availableRooms, selectedRoomIds]
  );
  const isWholeResort =
    availableRooms.length > 1 && availableRooms.every((r) => selectedRoomIds.includes(r.id));

  const validCheckIn = isValidIsoDate(checkIn) ? checkIn : '';
  const validCheckOut = isValidIsoDate(checkOut) ? checkOut : '';
  const nights = useMemo(
    () => (validCheckIn && validCheckOut ? countNights(validCheckIn, validCheckOut) : 0),
    [validCheckIn, validCheckOut]
  );

  const estimatedPrice = useMemo(
    () => calculateStayTotal(selectedRooms, validCheckIn, validCheckOut, Number(guests) || 2),
    [selectedRooms, validCheckIn, validCheckOut, guests]
  );

  async function refreshAvailability() {
    try {
      const res = await fetch('/api/availability', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { slots: PublicBookingSlot[] };
        setSlots(data.slots);
      }
    } catch {
      // Keep existing slots
    }
  }

  useEffect(() => {
    refreshAvailability();
  }, []);

  function buildWhatsAppUrl(booking: ConfirmedBooking, guestInfo: { name: string; phone: string; email: string; message: string }): string {
    const lines = [
      `Hello ${siteConfig.name},`,
      '',
      `New Booking Request`,
      `Reference: ${booking.bookingRef}`,
      `Properties: ${booking.roomName}`,
      `Check-in: ${formatReadableDate(booking.checkIn)}`,
      `Check-out: ${formatReadableDate(booking.checkOut)} (${booking.nights} ${booking.nights === 1 ? 'night' : 'nights'})`,
      `Guests: ${booking.guests}`,
      `Name: ${guestInfo.name}`,
    ];
    if (guestInfo.phone) lines.push(`Phone: ${guestInfo.phone}`);
    if (guestInfo.email) lines.push(`Email: ${guestInfo.email}`);
    if (booking.totalPrice) lines.push(`Estimated total: ${formatMoney(booking.totalPrice, booking.currency)}`);
    if (guestInfo.message) lines.push('', guestInfo.message);
    return `https://wa.me/${siteConfig.phoneDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function toggleProperty(id: string) {
    setErrorMsg('');
    setSelectedRoomIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== id);
      }
      return [...prev, id];
    });
  }

  function selectAllProperties() {
    setErrorMsg('');
    setSelectedRoomIds(availableRooms.map((r) => r.id));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');

    if (selectedRoomIds.length === 0) {
      setErrorMsg('Please select at least one available property.');
      return;
    }
    if (!validCheckIn || !validCheckOut || validCheckOut <= validCheckIn) {
      setErrorMsg('Please select both check-in and check-out dates on the calendar.');
      return;
    }
    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setErrorMsg('Please enter a phone/WhatsApp number or email address.');
      return;
    }
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErrorMsg('That email address does not look right.');
      return;
    }

    const gNum = Number(guests);
    if (!Number.isFinite(gNum) || gNum < 1 || gNum > 40) {
      setErrorMsg('Number of guests must be between 1 and 40.');
      return;
    }

    const capacity = selectedRooms.reduce((sum, r) => sum + (r.maxGuests || 2), 0);
    if (gNum > capacity) {
      setErrorMsg(`The selected stays sleep up to ${capacity} guests. Add another property or contact us.`);
      return;
    }

    // Open the tab while still inside the click, otherwise browsers block it after the request returns.
    const popup = window.open('', '_blank');
    if (popup) popup.opener = null;

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomIds: selectedRoomIds,
          isWholeResort,
          checkIn: validCheckIn,
          checkOut: validCheckOut,
          guests: gNum,
          guestName: name.trim(),
          guestPhone: phone.trim(),
          guestEmail: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        popup?.close();
        setErrorMsg(data.error || 'Could not complete booking. Please check your dates.');
        await refreshAvailability();
        return;
      }

      const saved = data.booking as ConfirmedBooking;
      const guestSnapshot = {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        message: message.trim(),
      };
      setConfirmed(saved);
      setConfirmedGuestSummary(guestSnapshot);
      setCheckIn('');
      setCheckOut('');
      await refreshAvailability();

      // Send directly to WhatsApp alongside saving in Admin Dashboard
      if (popup) popup.location.href = buildWhatsAppUrl(saved, guestSnapshot);
    } catch {
      popup?.close();
      setErrorMsg('Network error while submitting your booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLookup(e: FormEvent) {
    e.preventDefault();
    if (!lookupRef.trim()) return;
    setLookupLoading(true);
    setLookupError('');
    setLookupResult(null);
    try {
      const res = await fetch(`/api/bookings/lookup?ref=${encodeURIComponent(lookupRef.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || 'Booking not found.');
      } else {
        setLookupResult(data.booking);
      }
    } catch {
      setLookupError('Unable to check booking right now.');
    } finally {
      setLookupLoading(false);
    }
  }

  const totalCapacity = selectedRooms.reduce((sum, r) => sum + (r.maxGuests || 2), 0);
  const currency = selectedRooms[0]?.currency ?? 'USD';

  return (
    <div className="grid grid-cols-1 gap-8">
      {/* Shared Live Calendar */}
      <BookingCalendar
        mode="customer"
        rooms={rooms}
        selectedRoomIds={selectedRoomIds}
        onRoomsChange={(ids) => {
          setSelectedRoomIds(ids);
          setCheckIn('');
          setCheckOut('');
          setErrorMsg('');
        }}
        slots={slots}
        checkIn={checkIn}
        checkOut={checkOut}
        onSelectRange={(ci, co) => {
          setCheckIn(ci);
          setCheckOut(co);
          setErrorMsg('');
          setConfirmed(null);
        }}
      />

      {confirmed ? (
        <div role="status" className="rounded-2xl border border-forest/25 bg-mist/80 p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-cream">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-moss">Booking Submitted</span>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-forest-deep">
                Reference: <span className="text-forest">{confirmed.bookingRef}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                Your dates for <strong>{confirmed.roomName}</strong> ({formatReadableDate(confirmed.checkIn)} to{' '}
                {formatReadableDate(confirmed.checkOut)}, {confirmed.nights}{' '}
                {confirmed.nights === 1 ? 'night' : 'nights'}) are saved in our reservation system and held against
                double-booking.
              </p>

              <div className="mt-4 grid gap-3 rounded-xl border border-forest/15 bg-[#fffdf8] p-4 text-sm sm:grid-cols-3">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/55">Status</span>
                  <span className="font-semibold capitalize text-forest">{confirmed.status} confirmation</span>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/55">Guests</span>
                  <span className="font-semibold text-forest-deep">{confirmed.guests}</span>
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/55">Estimated total</span>
                  <span className="font-semibold text-forest-deep">
                    {confirmed.totalPrice ? formatMoney(confirmed.totalPrice, confirmed.currency) : 'Confirmed by team'}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {confirmedGuestSummary && (
                  <a
                    href={buildWhatsAppUrl(confirmed, confirmedGuestSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Send Details on WhatsApp
                  </a>
                )}
                <button type="button" onClick={() => setConfirmed(null)} className="btn btn-ghost">
                  Book Another Stay
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-6" aria-label="Book your stay">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/10 pb-4">
            <div>
              <h3 className="font-serif text-3xl font-medium text-forest-deep">Reservation Details</h3>
              <p className="text-xs text-ink/65">
                Check-in from {siteConfig.checkInTime} · Check-out by {siteConfig.checkOutTime}
              </p>
            </div>
            <div className="rounded-xl bg-mist px-4 py-2 text-right">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-moss">
                {isWholeResort
                  ? 'Entire Resort'
                  : selectedRooms.map((r) => r.name).join(' + ') || 'No property selected'}
              </span>
              <span className="font-serif text-lg font-semibold text-forest-deep">
                {estimatedPrice !== null
                  ? `${formatMoney(estimatedPrice, currency)} · ${nights} ${nights === 1 ? 'night' : 'nights'}`
                  : 'Pick your dates'}
              </span>
              {estimatedPrice !== null && <span className="block text-[11px] text-ink/60">Estimated total</span>}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-[#a33a2b]/30 bg-[#fdf1ef] px-4 py-3 text-sm font-medium text-[#8d2c1e]"
            >
              {errorMsg}
            </div>
          )}

          {/* Property selection checklist */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-forest-deep">
                Selected Properties ({selectedRooms.length} of {availableRooms.length} available)
              </span>
              {availableRooms.length > 1 && (
                <button
                  type="button"
                  onClick={selectAllProperties}
                  className="text-xs font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
                >
                  Book Entire Resort
                </button>
              )}
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {rooms.map((r) => {
                const unavailable = Boolean(r.temporarilyUnavailable);
                const checked = !unavailable && selectedRoomIds.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    disabled={unavailable}
                    onClick={() => toggleProperty(r.id)}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                      unavailable
                        ? 'cursor-not-allowed border-[#a33a2b]/20 bg-[#fdf1ef]/60 opacity-65'
                        : checked
                          ? 'border-forest bg-mist shadow-sm'
                          : 'border-forest/15 bg-paper hover:border-forest/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block truncate font-semibold text-forest-deep">{r.name}</span>
                      <span className="block text-xs text-ink/60">
                        {unavailable
                          ? 'Temporarily unavailable'
                          : `Up to ${r.maxGuests} guests · ${
                              r.pricePerNight > 0 ? `${formatMoney(r.weekdayRate || r.pricePerNight, r.currency)} / night` : 'Request rates'
                            }`}
                      </span>
                    </div>
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${
                        checked
                          ? 'border-forest bg-forest text-cream'
                          : 'border-forest/30 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="bk-checkin" className="mb-1.5 block text-sm font-semibold text-forest-deep">
                Check-in <span className="text-[#a33a2b]">*</span>
              </label>
              <input
                id="bk-checkin"
                type="date"
                min="2024-01-01"
                max="2100-12-31"
                className="field"
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  if (checkOut && e.target.value >= checkOut) setCheckOut('');
                }}
              />
            </div>
            <div>
              <label htmlFor="bk-checkout" className="mb-1.5 block text-sm font-semibold text-forest-deep">
                Check-out <span className="text-[#a33a2b]">*</span>
              </label>
              <input
                id="bk-checkout"
                type="date"
                min={validCheckIn || '2024-01-01'}
                max="2100-12-31"
                className="field"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="bk-guests" className="mb-1.5 block text-sm font-semibold text-forest-deep">
                Guests (up to {totalCapacity || 12}) <span className="text-[#a33a2b]">*</span>
              </label>
              <input
                id="bk-guests"
                type="number"
                min={1}
                max={40}
                className="field"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="bk-name" className="mb-1.5 block text-sm font-semibold text-forest-deep">
                Your name <span className="text-[#a33a2b]">*</span>
              </label>
              <input
                id="bk-name"
                autoComplete="name"
                required
                className="field"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="bk-phone" className="mb-1.5 block text-sm font-semibold text-forest-deep">
                Phone or WhatsApp <span className="text-[#a33a2b]">*</span>
              </label>
              <input
                id="bk-phone"
                type="tel"
                autoComplete="tel"
                className="field"
                placeholder="+94 77 ..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label htmlFor="bk-email" className="mb-1.5 block text-sm font-semibold text-forest-deep">
              Email
            </label>
            <input
              id="bk-email"
              type="email"
              autoComplete="email"
              className="field"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="bk-msg" className="mb-1.5 block text-sm font-semibold text-forest-deep">
              Special requests or notes
            </label>
            <textarea
              id="bk-msg"
              rows={3}
              className="field resize-y"
              placeholder="Meal preferences, arrival time, airport transfer, or questions"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" disabled={submitting} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            {submitting ? 'Confirming dates…' : 'Confirm & Send Booking'}
          </button>

          <p className="flex items-start gap-2 text-xs leading-relaxed text-ink/65">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <span>
              Submitting reserves your dates in our system and opens WhatsApp with your booking reference so our team can
              confirm right away.
            </span>
          </p>
        </form>
      )}

      {/* Check existing booking status */}
      <div className="rounded-2xl border border-forest/15 bg-mist/50 p-5">
        <form onSubmit={handleLookup} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="bk-lookup" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.16em] text-moss">
              Check Existing Booking Status
            </label>
            <input
              id="bk-lookup"
              className="field"
              placeholder="Enter booking reference (e.g. RL-20261212-A3F9)"
              value={lookupRef}
              onChange={(e) => setLookupRef(e.target.value)}
            />
          </div>
          <button type="submit" disabled={lookupLoading} className="btn btn-ghost min-h-12">
            <Search className="h-4 w-4" aria-hidden="true" />
            {lookupLoading ? 'Checking…' : 'Check status'}
          </button>
        </form>
        {lookupError && <p className="mt-2.5 text-sm text-[#a33a2b]">{lookupError}</p>}
        {lookupResult && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-forest/15 bg-[#fffdf8] px-4 py-3 text-sm">
            <div>
              <strong className="text-forest-deep">{lookupResult.bookingRef}</strong> · {lookupResult.roomName}
              <span className="block text-xs text-ink/65">
                {formatReadableDate(lookupResult.checkIn)} to {formatReadableDate(lookupResult.checkOut)} (
                {lookupResult.nights} nights · {lookupResult.guests} guests)
              </span>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                lookupResult.status === 'confirmed'
                  ? 'bg-forest text-cream'
                  : lookupResult.status === 'cancelled'
                    ? 'bg-[#f7e9e6] text-[#a33a2b]'
                    : 'bg-lantern/30 text-forest-deep'
              }`}
            >
              {lookupResult.status}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
