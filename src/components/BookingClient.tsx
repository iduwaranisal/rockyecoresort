'use client';

import { useEffect, useState } from 'react';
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
      className={isCheckIn ? 'cal-checkin' : 'cal-checkout'}
      aria-label={isCheckIn ? 'Check-in Calendar' : 'Check-out Calendar'}
    >
      <span className="cal-badge">
        {isCheckIn ? '● Check-In Calendar' : '○ Check-Out Calendar'}
      </span>
      <div className="cal-header">
        <h2 className="cal-month-title">
          {MONTHS[month]} {year}
        </h2>
        <div className="cal-nav">
          <button type="button" onClick={onPrevMonth} aria-label="Previous Month">
            &lsaquo;
          </button>
          <button type="button" onClick={onNextMonth} aria-label="Next Month">
            &rsaquo;
          </button>
        </div>
      </div>

      <div className="cal-weekdays">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>

      <div className="cal-days">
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

          return (
            <button
              key={day}
              type="button"
              disabled={disabled}
              className={`cal-day ${isSelected ? 'selected' : ''} ${inRange ? 'in-range' : ''}`}
              onClick={() => onSelectDate(cellDate)}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="cal-footer-note">
        <span>{isCheckIn ? 'Arrival Window' : 'Departure Window'}</span>
        <strong>{isCheckIn ? '14:00 – 23:00' : '10:00 – 11:00'}</strong>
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
    <div className="booking-layout">
      <div>
        <div className="calendars-pair" data-reveal="up">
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

        <div className="booking-panel" data-reveal="up" style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
          <span className="eyebrow">Step 2 &bull; Choose Accommodation</span>
          <h2 className="display-title" style={{ fontSize: '1.85rem', marginTop: '8px' }}>
            Official LKR Rates (Breakfast Included)
          </h2>
          <div className="room-select-list">
            {ROOM_OPTIONS.map((room) => (
              <button
                key={room.id}
                type="button"
                className={`room-option ${room.id === selectedRoom.id ? 'active' : ''}`}
                onClick={() => handleSelectRoom(room)}
              >
                <span className="room-option-title">{room.name}</span>
                <span className="room-option-meta">
                  {room.capacity} &bull; {room.shortDesc}
                </span>
                <span className="room-option-price">LKR {room.rate.toLocaleString()} / night</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <aside className="summary-card" data-reveal="right">
        <span className="eyebrow">Your Stay Summary</span>
        <h2 className="display-title" style={{ fontSize: '1.9rem', marginTop: '8px' }}>
          {selectedRoom.name}
        </h2>
        <p style={{ color: 'var(--text-light-muted)', fontSize: '0.92rem', marginTop: '4px' }}>
          {nights} Night{nights > 1 ? 's' : ''} &times; LKR {selectedRoom.rate.toLocaleString()}
        </p>

        <div className="summary-dates">
          <div className="summary-date-box">
            <span>Check-In</span>
            <strong>{formatDisplay(checkInDate)}</strong>
          </div>
          <div className="summary-date-box">
            <span>Check-Out</span>
            <strong>{formatDisplay(checkOutDate)}</strong>
          </div>
        </div>

        <div className="guest-controls">
          <div>
            <strong style={{ display: 'block' }}>Guests</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-light-muted)' }}>
              Max {selectedRoom.maxGuests} guests
            </span>
          </div>
          <div className="stepper">
            <button
              type="button"
              aria-label="Decrease Guests"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
            >
              &minus;
            </button>
            <strong>{guests}</strong>
            <button
              type="button"
              aria-label="Increase Guests"
              onClick={() => setGuests((g) => Math.min(selectedRoom.maxGuests, g + 1))}
            >
              +
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-light-muted)' }}>
          <span>Daily Breakfast</span>
          <span style={{ color: 'var(--brand-gold)', fontWeight: 600 }}>Included</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-light-muted)', marginTop: '8px' }}>
          <span>WiFi &amp; Private Parking</span>
          <span style={{ color: 'var(--brand-gold)', fontWeight: 600 }}>Complimentary</span>
        </div>

        <div className="summary-total">
          <span style={{ fontSize: '0.95rem', color: 'var(--text-light-muted)' }}>Estimated Total</span>
          <strong>LKR {total.toLocaleString()}</strong>
        </div>

        <div className="summary-actions">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            Confirm Instantly on WhatsApp &rarr;
          </a>
          <a href={bookingComHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Check Live on Booking.com
          </a>
          <a href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`} className="btn btn-outline">
            Call Host: {RESORT_INFO.phone}
          </a>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'var(--text-light-muted)', marginTop: '16px', textAlign: 'center' }}>
          Smoke-free property &bull; Pets not allowed &bull; No parties/events
        </p>
      </aside>
    </div>
  );
}

