'use client';

import { CSSProperties, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { RESORT_INFO, ROOM_OPTIONS, RoomOption } from '@/data/resortData';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function startOfDay(d: Date): Date {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function formatISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDisplay(d: Date): string {
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function diffNights(a: Date, b: Date): number {
  return Math.max(1, Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24)));
}

interface CalendarProps {
  type: 'checkin' | 'checkout';
  viewDate: Date;
  today: Date;
  checkInDate: Date;
  checkOutDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onSelectDate: (date: Date) => void;
}

function ModernCalendar({
  type,
  viewDate,
  today,
  checkInDate,
  checkOutDate,
  onPrevMonth,
  onNextMonth,
  onSelectDate,
}: CalendarProps) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const isCheckIn = type === 'checkin';
  const spacers = Array.from({ length: firstDay });
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div
      aria-label={isCheckIn ? 'Check-in Calendar' : 'Check-out Calendar'}
      className={
        isCheckIn
          ? 'cal-checkin rounded-3xl border border-brand-gold/30 bg-gradient-to-b from-forest-card/95 to-abyss/95 p-4 sm:p-6 shadow-2xl'
          : 'cal-checkout rounded-3xl border border-brand-forest/15 bg-parchment p-4 sm:p-6 text-[#162620] shadow-xl'
      }
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] mb-3 ${
          isCheckIn ? 'bg-brand-gold/15 text-brand-gold' : 'bg-brand-forest/10 text-brand-forest'
        }`}
      >
        {isCheckIn ? '● Check-In Calendar' : '○ Check-Out Calendar'}
      </span>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-serif text-xl sm:text-2xl font-semibold">
          {MONTHS[month]} {year}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onPrevMonth}
            aria-label="Previous Month"
            className={`grid h-8 w-8 place-items-center rounded-full text-lg transition-colors cursor-pointer ${
              isCheckIn
                ? 'bg-white/10 text-white hover:bg-brand-gold hover:text-abyss'
                : 'bg-brand-forest/10 text-brand-forest hover:bg-brand-forest hover:text-white'
            }`}
          >
            &lsaquo;
          </button>
          <button
            type="button"
            onClick={onNextMonth}
            aria-label="Next Month"
            className={`grid h-8 w-8 place-items-center rounded-full text-lg transition-colors cursor-pointer ${
              isCheckIn
                ? 'bg-white/10 text-white hover:bg-brand-gold hover:text-abyss'
                : 'bg-brand-forest/10 text-brand-forest hover:bg-brand-forest hover:text-white'
            }`}
          >
            &rsaquo;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center mb-1.5">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
          <span key={d} className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider opacity-60 py-1">
            {d}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center">
        {spacers.map((_, idx) => (
          <span key={`sp-${idx}`} />
        ))}
        {days.map((day) => {
          const cellDate = startOfDay(new Date(year, month, day));
          const isPast = cellDate < today;
          const isInvalidCheckout = !isCheckIn && cellDate <= checkInDate;
          const disabled = isPast || isInvalidCheckout;

          const isSelected = isCheckIn
            ? cellDate.getTime() === checkInDate.getTime()
            : cellDate.getTime() === checkOutDate.getTime();

          const inRange = cellDate > checkInDate && cellDate < checkOutDate;

          let stateClass = isCheckIn
            ? 'rounded-xl text-[#f5f3ee] hover:bg-brand-gold/20'
            : 'rounded-full text-[#162620] hover:bg-brand-moss/20';

          if (inRange) {
            stateClass = isCheckIn
              ? 'rounded-xl bg-brand-olive/25 text-white'
              : 'rounded-full bg-brand-moss/20 text-brand-forest';
          }

          if (isSelected) {
            stateClass = isCheckIn
              ? 'selected rounded-xl bg-brand-gold text-abyss shadow-lg shadow-brand-gold/30'
              : 'selected rounded-full bg-brand-forest text-white shadow-lg shadow-brand-forest/30';
          }

          return (
            <button
              key={day}
              type="button"
              disabled={disabled}
              onClick={() => onSelectDate(cellDate)}
              className={`aspect-square w-full grid place-items-center text-xs sm:text-sm font-semibold transition-all ${
                disabled ? 'opacity-25 cursor-not-allowed' : 'cursor-pointer'
              } ${stateClass}`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div
        className={`mt-4 flex items-center justify-between border-t pt-3 text-xs ${
          isCheckIn ? 'border-white/10 text-[#f5f3ee]/70' : 'border-brand-forest/15 text-[#4c5d56]'
        }`}
      >
        <span>{isCheckIn ? 'Arrival Window' : 'Departure Window'}</span>
        <strong className={isCheckIn ? 'text-white' : 'text-brand-forest'}>
          {isCheckIn ? '14:00 – 23:00' : '10:00 – 11:00'}
        </strong>
      </div>
    </div>
  );
}

export default function BookingClient() {
  const searchParams = useSearchParams();
  const [today] = useState<Date>(() => startOfDay(new Date()));

  const [checkInDate, setCheckInDate] = useState<Date>(() => {
    const d = startOfDay(new Date());
    d.setDate(d.getDate() + 1);
    return d;
  });

  const [checkOutDate, setCheckOutDate] = useState<Date>(() => {
    const d = startOfDay(new Date());
    d.setDate(d.getDate() + 3);
    return d;
  });

  const [checkInView, setCheckInView] = useState<Date>(
    () => new Date(checkInDate.getFullYear(), checkInDate.getMonth(), 1)
  );
  const [checkOutView, setCheckOutView] = useState<Date>(
    () => new Date(checkOutDate.getFullYear(), checkOutDate.getMonth(), 1)
  );

  const [selectedRoom, setSelectedRoom] = useState<RoomOption>(ROOM_OPTIONS[0]);
  const [guests, setGuests] = useState<number>(2);

  useEffect(() => {
    const paramRoom = searchParams.get('room');
    if (paramRoom) {
      const found = ROOM_OPTIONS.find((r) => r.id === paramRoom);
      if (found) {
        setSelectedRoom(found);
        setGuests((g) => Math.min(g, found.maxGuests));
      }
    }
  }, [searchParams]);

  const handleSelectCheckIn = (date: Date) => {
    setCheckInDate(date);
    if (checkOutDate <= date) {
      const next = new Date(date);
      next.setDate(date.getDate() + 1);
      setCheckOutDate(next);
      setCheckOutView(new Date(next.getFullYear(), next.getMonth(), 1));
    }
  };

  const handleSelectRoom = (room: RoomOption) => {
    setSelectedRoom(room);
    setGuests((g) => Math.min(g, room.maxGuests));
  };

  const nights = diffNights(checkInDate, checkOutDate);
  const total = nights * selectedRoom.rate;

  const waText = encodeURIComponent(
    `Hello ${RESORT_INFO.name}! I would like to reserve:\n` +
      `• Accommodation: ${selectedRoom.name}\n` +
      `• Check-in: ${formatDisplay(checkInDate)} (from 14:00)\n` +
      `• Check-out: ${formatDisplay(checkOutDate)} (until 11:00)\n` +
      `• Duration: ${nights} night(s)\n` +
      `• Guests: ${guests}\n` +
      `• Estimated Total (Breakfast Included): LKR ${total.toLocaleString()}`
  );
  const whatsappHref = `${RESORT_INFO.whatsappUrl}&text=${waText}`;
  const bookingComHref = `${RESORT_INFO.bookingUrl}?checkin=${formatISO(checkInDate)}&checkout=${formatISO(checkOutDate)}&group_adults=${guests}&no_rooms=1`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-7 sm:gap-8 items-start">
      <div className="min-w-0">
        <div className="calendars-pair grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-7" data-reveal="up">
          <ModernCalendar
            type="checkin"
            viewDate={checkInView}
            today={today}
            checkInDate={checkInDate}
            checkOutDate={checkOutDate}
            onPrevMonth={() =>
              setCheckInView(new Date(checkInView.getFullYear(), checkInView.getMonth() - 1, 1))
            }
            onNextMonth={() =>
              setCheckInView(new Date(checkInView.getFullYear(), checkInView.getMonth() + 1, 1))
            }
            onSelectDate={handleSelectCheckIn}
          />

          <ModernCalendar
            type="checkout"
            viewDate={checkOutView}
            today={today}
            checkInDate={checkInDate}
            checkOutDate={checkOutDate}
            onPrevMonth={() =>
              setCheckOutView(new Date(checkOutView.getFullYear(), checkOutView.getMonth() - 1, 1))
            }
            onNextMonth={() =>
              setCheckOutView(new Date(checkOutView.getFullYear(), checkOutView.getMonth() + 1, 1))
            }
            onSelectDate={(d) => setCheckOutDate(d)}
          />
        </div>

        <div
          className="booking-panel rounded-3xl border border-white/10 bg-forest-card p-5 sm:p-7"
          data-reveal="up"
          style={{ '--reveal-delay': '100ms' } as CSSProperties}
        >
          <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 before:bg-brand-gold">
            Step 2 &bull; Choose Accommodation
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-2 mb-4">
            Official LKR Rates (Breakfast Included)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROOM_OPTIONS.map((room) => {
              const active = room.id === selectedRoom.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleSelectRoom(room)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-brand-gold bg-brand-gold/15'
                      : 'border-white/10 bg-white/[0.03] hover:border-brand-gold/45'
                  }`}
                >
                  <span className="font-serif text-xl font-semibold text-white block">{room.name}</span>
                  <span className="text-xs text-[#f5f3ee]/70 block my-1">
                    {room.capacity} &bull; {room.shortDesc}
                  </span>
                  <span className="text-sm font-bold text-brand-gold">
                    LKR {room.rate.toLocaleString()} / night
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <aside
        className="summary-card lg:sticky lg:top-24 rounded-3xl border border-brand-gold/35 bg-gradient-to-b from-forest-card to-abyss p-6 sm:p-7 shadow-2xl"
        data-reveal="right"
      >
        <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 before:bg-brand-gold">
          Your Stay Summary
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-2">
          {selectedRoom.name}
        </h2>
        <p className="text-sm text-[#f5f3ee]/70 mt-1">
          {nights} Night{nights > 1 ? 's' : ''} &times; LKR {selectedRoom.rate.toLocaleString()}
        </p>

        <div className="grid grid-cols-2 gap-3 my-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-gold">Check-In</span>
            <strong className="text-xs sm:text-sm text-white">{formatDisplay(checkInDate)}</strong>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-gold">Check-Out</span>
            <strong className="text-xs sm:text-sm text-white">{formatDisplay(checkOutDate)}</strong>
          </div>
        </div>

        <div className="flex items-center justify-between border-y border-white/10 py-3.5 mb-4">
          <div>
            <strong className="block text-sm text-white">Guests</strong>
            <span className="text-xs text-[#f5f3ee]/70">Max {selectedRoom.maxGuests} guests</span>
          </div>
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              aria-label="Decrease Guests"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 font-bold text-white transition-colors hover:bg-brand-gold hover:text-abyss cursor-pointer"
            >
              &minus;
            </button>
            <strong className="text-base text-white">{guests}</strong>
            <button
              type="button"
              aria-label="Increase Guests"
              onClick={() => setGuests((g) => Math.min(selectedRoom.maxGuests, g + 1))}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 font-bold text-white transition-colors hover:bg-brand-gold hover:text-abyss cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex justify-between text-sm text-[#f5f3ee]/75">
          <span>Daily Breakfast</span>
          <span className="font-semibold text-brand-gold">Included</span>
        </div>
        <div className="flex justify-between text-sm text-[#f5f3ee]/75 mt-2">
          <span>WiFi &amp; Private Parking</span>
          <span className="font-semibold text-brand-gold">Complimentary</span>
        </div>

        <div className="flex items-baseline justify-between my-6">
          <span className="text-sm text-[#f5f3ee]/75">Estimated Total</span>
          <strong className="font-serif text-3xl font-semibold text-brand-gold">
            LKR {total.toLocaleString()}
          </strong>
        </div>

        <div className="flex flex-col gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#1e8e5a] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#187549] hover:-translate-y-0.5"
          >
            Confirm Instantly on WhatsApp &rarr;
          </a>
          <a
            href={bookingComHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-[#d4b05c] px-6 py-3.5 text-sm font-bold text-abyss shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Check Live on Booking.com
          </a>
          <a
            href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-brand-gold hover:text-brand-gold"
          >
            Call Host: {RESORT_INFO.phone}
          </a>
        </div>

        <p className="mt-4 text-center text-xs text-[#f5f3ee]/60">
          Smoke-free property &bull; Pets not allowed &bull; No parties/events
        </p>
      </aside>
    </div>
  );
}
