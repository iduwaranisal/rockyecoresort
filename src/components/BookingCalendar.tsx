'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, Check, ChevronLeft, ChevronRight, Info, Lock } from 'lucide-react';
import { addDaysIso, countNights, formatReadableDate, isValidIsoDate, todayIso } from '@/lib/dates';
import type { BookingDoc, PublicBookingSlot, RoomDoc } from '@/lib/types';
import { formatMoney } from '@/lib/money';

export type CalendarSlot = PublicBookingSlot | BookingDoc;

interface BookingCalendarProps {
  mode: 'customer' | 'admin';
  rooms: RoomDoc[];
  /** Used in Admin matrix mode ('all') or single-room fallback */
  selectedRoomId?: string;
  onRoomChange?: (roomId: string) => void;
  /** Multi-property selection: when provided, calendar checks combined availability across all selectedRoomIds */
  selectedRoomIds?: string[];
  onRoomsChange?: (roomIds: string[]) => void;
  slots: CalendarSlot[];
  checkIn: string;
  checkOut: string;
  onSelectRange: (checkIn: string, checkOut: string) => void;
  onBookingClick?: (booking: BookingDoc) => void;
  allowPastDates?: boolean;
  showAllRoomsOption?: boolean;
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function isAdminBooking(slot: CalendarSlot): slot is BookingDoc {
  return 'bookingRef' in slot;
}

function slotCoversRoom(slot: CalendarSlot, targetIds: string[]): boolean {
  if (isAdminBooking(slot) && slot.status === 'cancelled') return false;
  const ids =
    'roomIds' in slot && Array.isArray(slot.roomIds) && slot.roomIds.length > 0
      ? slot.roomIds
      : [slot.roomId];
  return ids.some((id) => targetIds.includes(id));
}

function getMonthDays(year: number, monthIndex: number): { iso: string; day: number; inMonth: boolean }[] {
  const firstDay = new Date(Date.UTC(year, monthIndex, 1));
  const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0));
  const startDow = (firstDay.getUTCDay() + 6) % 7;
  const totalDays = lastDay.getUTCDate();

  const cells: { iso: string; day: number; inMonth: boolean }[] = [];
  for (let i = startDow - 1; i >= 0; i -= 1) {
    const d = new Date(Date.UTC(year, monthIndex, -i));
    cells.push({ iso: d.toISOString().slice(0, 10), day: d.getUTCDate(), inMonth: false });
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const d = new Date(Date.UTC(year, monthIndex, day));
    cells.push({ iso: d.toISOString().slice(0, 10), day, inMonth: true });
  }
  while (cells.length % 7 !== 0) {
    const offset = cells.length - (startDow + totalDays) + 1;
    const d = new Date(Date.UTC(year, monthIndex + 1, offset));
    cells.push({ iso: d.toISOString().slice(0, 10), day: d.getUTCDate(), inMonth: false });
  }
  return cells;
}

function getAllDaysInMonth(year: number, monthIndex: number): { iso: string; day: number; dow: string }[] {
  const totalDays = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const out: { iso: string; day: number; dow: string }[] = [];
  for (let day = 1; day <= totalDays; day += 1) {
    const dt = new Date(Date.UTC(year, monthIndex, day));
    out.push({
      iso: dt.toISOString().slice(0, 10),
      day,
      dow: dt.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }).slice(0, 2),
    });
  }
  return out;
}

export default function BookingCalendar({
  mode,
  rooms,
  selectedRoomId = '',
  onRoomChange,
  selectedRoomIds,
  onRoomsChange,
  slots,
  checkIn,
  checkOut,
  onSelectRange,
  onBookingClick,
  allowPastDates = false,
  showAllRoomsOption = false,
}: BookingCalendarProps) {
  const today = todayIso();
  const safeCheckIn = isValidIsoDate(checkIn) ? checkIn : '';
  const safeCheckOut = isValidIsoDate(checkOut) ? checkOut : '';
  const initialDate = safeCheckIn || today;
  const [viewYear, setViewYear] = useState(() => Number(initialDate.slice(0, 4)));
  const [viewMonth, setViewMonth] = useState(() => Number(initialDate.slice(5, 7)) - 1);
  const [hoverDate, setHoverDate] = useState<string>('');
  const [notice, setNotice] = useState<string>('');

  const minDate = allowPastDates ? '' : today;

  const isMatrixMode = mode === 'admin' && selectedRoomId === 'all' && (!selectedRoomIds || selectedRoomIds.length === 0);

  const activeTargetIds = useMemo(() => {
    if (selectedRoomIds && selectedRoomIds.length > 0) return selectedRoomIds;
    if (selectedRoomId && selectedRoomId !== 'all') return [selectedRoomId];
    return [];
  }, [selectedRoomIds, selectedRoomId]);

  const availableCustomerRooms = useMemo(
    () => rooms.filter((r) => r.active && !r.temporarilyUnavailable),
    [rooms]
  );

  const activeSlots = useMemo(() => {
    return slots.filter((s) => {
      if (isAdminBooking(s) && s.status === 'cancelled') return false;
      if (isMatrixMode) return true;
      if (activeTargetIds.length === 0) return false;
      return slotCoversRoom(s, activeTargetIds);
    });
  }, [slots, isMatrixMode, activeTargetIds]);

  const nightMap = useMemo(() => {
    const map = new Map<string, CalendarSlot>();
    if (isMatrixMode) return map;
    for (const s of activeSlots) {
      if (!isValidIsoDate(s.checkIn) || !isValidIsoDate(s.checkOut)) continue;
      let cur = s.checkIn;
      let guard = 0;
      while (cur < s.checkOut && guard < 180) {
        map.set(cur, s);
        const next = addDaysIso(cur, 1);
        if (next === cur) break;
        cur = next;
        guard += 1;
      }
    }
    return map;
  }, [activeSlots, isMatrixMode]);

  const checkOutMorningSet = useMemo(() => {
    const set = new Set<string>();
    if (isMatrixMode) return set;
    for (const s of activeSlots) {
      if (isValidIsoDate(s.checkOut) && !nightMap.has(s.checkOut)) {
        set.add(s.checkOut);
      }
    }
    return set;
  }, [activeSlots, nightMap, isMatrixMode]);

  function rangeHasConflict(start: string, end: string): boolean {
    if (!isValidIsoDate(start) || !isValidIsoDate(end) || end <= start) return true;
    let cur = start;
    let guard = 0;
    while (cur < end && guard < 180) {
      if (nightMap.has(cur)) return true;
      const next = addDaysIso(cur, 1);
      if (next === cur) break;
      cur = next;
      guard += 1;
    }
    return false;
  }

  function handleDayClick(iso: string) {
    setNotice('');
    if (minDate && iso < minDate) return;

    const occupyingSlot = nightMap.get(iso);

    if (mode === 'admin' && occupyingSlot && isAdminBooking(occupyingSlot) && (!safeCheckIn || safeCheckOut)) {
      onBookingClick?.(occupyingSlot);
      return;
    }

    if (!safeCheckIn || (safeCheckIn && safeCheckOut) || iso <= safeCheckIn) {
      if (occupyingSlot) {
        setNotice('That night is already reserved. Pick an open check-in date.');
        return;
      }
      onSelectRange(iso, '');
      return;
    }

    if (rangeHasConflict(safeCheckIn, iso)) {
      if (occupyingSlot) {
        if (mode === 'admin' && isAdminBooking(occupyingSlot)) {
          onBookingClick?.(occupyingSlot);
          return;
        }
        setNotice('Selected dates overlap an existing booking. Choose a check-out before reserved nights.');
      } else {
        setNotice('Your stay cannot span across reserved nights. Please pick an earlier check-out date.');
      }
      return;
    }

    onSelectRange(safeCheckIn, iso);
  }

  function toggleMultiRoom(roomId: string) {
    if (!onRoomsChange) {
      onRoomChange?.(roomId);
      setNotice('');
      return;
    }
    setNotice('');
    const current = activeTargetIds;
    if (current.includes(roomId)) {
      if (current.length === 1) return; // Keep at least one selected
      onRoomsChange(current.filter((id) => id !== roomId));
    } else {
      onRoomsChange([...current, roomId]);
    }
  }

  function selectAllAvailable() {
    if (!onRoomsChange) return;
    setNotice('');
    const pool = mode === 'customer' ? availableCustomerRooms : rooms.filter((r) => r.active);
    onRoomsChange(pool.map((r) => r.id));
  }

  function goPrevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function goNextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function goToday() {
    setViewYear(Number(today.slice(0, 4)));
    setViewMonth(Number(today.slice(5, 7)) - 1);
  }

  const monthLabel = new Date(Date.UTC(viewYear, viewMonth, 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const cells = useMemo(() => getMonthDays(viewYear, viewMonth), [viewYear, viewMonth]);
  const monthDays = useMemo(() => getAllDaysInMonth(viewYear, viewMonth), [viewYear, viewMonth]);

  const nights = safeCheckIn && safeCheckOut ? countNights(safeCheckIn, safeCheckOut) : 0;
  const previewEnd =
    safeCheckIn && !safeCheckOut && hoverDate > safeCheckIn && !rangeHasConflict(safeCheckIn, hoverDate) ? hoverDate : '';

  const allAvailableSelected =
    Boolean(onRoomsChange) &&
    availableCustomerRooms.length > 1 &&
    availableCustomerRooms.every((r) => activeTargetIds.includes(r.id));

  return (
    <div className="rounded-2xl border border-forest/15 bg-[#fffdf8] p-4 shadow-[0_24px_60px_-42px_rgba(18,52,42,0.45)] sm:p-6">
      {/* Property selector */}
      <div className="flex flex-col gap-3 border-b border-forest/10 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-moss">
            <CalendarDays className="h-4 w-4 text-forest" aria-hidden="true" />
            <span>{mode === 'admin' ? 'Resort Calendar' : 'Select Properties & Dates'}</span>
          </div>
          {safeCheckIn && (
            <button
              type="button"
              onClick={() => {
                onSelectRange('', '');
                setNotice('');
              }}
              className="text-xs font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              Clear dates
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Select properties for calendar">
          {showAllRoomsOption && (
            <button
              type="button"
              onClick={() => {
                onRoomsChange?.([]);
                onRoomChange?.('all');
              }}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isMatrixMode
                  ? 'bg-forest text-cream shadow-sm'
                  : 'border border-forest/20 bg-paper text-forest-deep hover:border-forest/45'
              }`}
            >
              All Properties (Matrix)
            </button>
          )}

          {onRoomsChange && availableCustomerRooms.length > 1 && (
            <button
              type="button"
              onClick={selectAllAvailable}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                allAvailableSelected
                  ? 'bg-forest-deep text-lantern shadow-sm'
                  : 'border border-forest/25 bg-mist text-forest-deep hover:border-forest/50'
              }`}
            >
              {allAvailableSelected && <Check className="h-3.5 w-3.5" />}
              Entire Resort (All Available)
            </button>
          )}

          {rooms.map((room) => {
            const unavailable = Boolean(room.temporarilyUnavailable);
            const active = !isMatrixMode && activeTargetIds.includes(room.id);
            const disabled = mode === 'customer' && unavailable;

            return (
              <button
                key={room.id}
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (onRoomsChange) {
                    toggleMultiRoom(room.id);
                  } else {
                    onRoomChange?.(room.id);
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  disabled
                    ? 'cursor-not-allowed border border-[#a33a2b]/20 bg-[#f7e9e6]/70 text-[#8d2c1e]/70'
                    : active
                      ? 'bg-forest text-cream shadow-sm'
                      : 'border border-forest/20 bg-paper text-forest-deep hover:border-forest/45'
                }`}
              >
                {onRoomsChange && active && <Check className="h-3.5 w-3.5" />}
                <span>{room.name}</span>
                {unavailable && <span className="text-[10px] opacity-80">(Unavailable)</span>}
                {!unavailable && room.pricePerNight > 0 && (
                  <span className={`text-[0.72rem] ${active ? 'text-lantern' : 'text-moss'}`}>
                    · {formatMoney(room.weekdayRate || room.pricePerNight, room.currency)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {onRoomsChange && (
          <p className="text-xs text-ink/60">
            Select one property, tap multiple properties to combine them, or choose Entire Resort.
          </p>
        )}
      </div>

      {/* Month header */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-start">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Previous month"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-forest/20 text-forest-deep transition-colors hover:bg-forest hover:text-cream"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h3 className="min-w-0 text-center font-serif text-xl font-semibold text-forest-deep sm:min-w-[10rem] sm:text-2xl">
              {monthLabel}
            </h3>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-forest/20 text-forest-deep transition-colors hover:bg-forest hover:text-cream"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={goToday}
            className="rounded-full border border-forest/20 px-3 py-1 text-xs font-semibold text-forest-deep hover:bg-mist"
          >
            Today
          </button>
        </div>

        {!isMatrixMode && (
          <div className="rounded-full bg-mist px-3.5 py-1.5 text-xs font-medium text-forest-deep">
            {!safeCheckIn && 'Select check-in date'}
            {safeCheckIn && !safeCheckOut && `Check-in: ${formatReadableDate(safeCheckIn)} — pick check-out`}
            {safeCheckIn && safeCheckOut && (
              <span>
                <strong>{formatReadableDate(safeCheckIn)}</strong> to <strong>{formatReadableDate(safeCheckOut)}</strong> (
                {nights} {nights === 1 ? 'night' : 'nights'})
              </span>
            )}
          </div>
        )}
      </div>

      {notice && (
        <div
          role="status"
          className="mt-3 flex items-center gap-2 rounded-xl border border-[#b45309]/25 bg-[#fef3c7] px-3.5 py-2.5 text-xs font-medium text-[#92400e]"
        >
          <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {/* VIEW A: Admin All-Rooms Matrix Timeline */}
      {isMatrixMode ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-forest/15">
          <table className="w-full min-w-[760px] border-collapse text-left text-xs">
            <thead>
              <tr className="bg-mist/80 text-forest-deep">
                <th className="sticky left-0 z-10 min-w-[140px] border-b border-r border-forest/15 bg-mist px-3 py-2.5 font-semibold">
                  Property
                </th>
                {monthDays.map((d) => {
                  const isToday = d.iso === today;
                  return (
                    <th
                      key={d.iso}
                      className={`min-w-[28px] border-b border-r border-forest/10 px-1 py-1.5 text-center font-medium ${
                        isToday ? 'bg-lantern/25 font-bold text-forest-deep' : ''
                      }`}
                    >
                      <div className="text-[10px] opacity-65">{d.dow}</div>
                      <div>{d.day}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => {
                const roomBookings = activeSlots.filter(
                  (s): s is BookingDoc => isAdminBooking(s) && slotCoversRoom(s, [room.id])
                );
                return (
                  <tr key={room.id} className="border-b border-forest/10 last:border-b-0">
                    <td className="sticky left-0 z-10 border-r border-forest/15 bg-[#fffdf8] px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onRoomsChange?.([room.id]);
                          onRoomChange?.(room.id);
                        }}
                        className="text-left font-semibold text-forest-deep hover:text-forest hover:underline"
                      >
                        {room.name}
                      </button>
                      <div className="text-[11px] text-ink/60">
                        {room.temporarilyUnavailable
                          ? 'Temp. unavailable'
                          : room.pricePerNight > 0
                            ? `${formatMoney(room.weekdayRate || room.pricePerNight, room.currency)}/nt`
                            : 'Request rates'}
                      </div>
                    </td>
                    {monthDays.map((d) => {
                      const booking = roomBookings.find((b) => b.checkIn <= d.iso && d.iso < b.checkOut);
                      if (booking) {
                        const isStart = booking.checkIn === d.iso;
                        const tone =
                          booking.status === 'confirmed'
                            ? 'bg-forest text-cream'
                            : booking.status === 'pending'
                              ? 'bg-lantern text-forest-deep'
                              : 'bg-stone text-cream';
                        return (
                          <td key={d.iso} className="border-r border-forest/10 p-0.5">
                            <button
                              type="button"
                              onClick={() => onBookingClick?.(booking)}
                              title={`${booking.guestName} (${booking.status}) · ${booking.checkIn} to ${booking.checkOut}`}
                              className={`flex h-8 w-full items-center justify-center rounded ${tone} text-[10px] font-bold transition-opacity hover:opacity-85`}
                            >
                              {isStart ? booking.guestName.slice(0, 3).toUpperCase() : '·'}
                            </button>
                          </td>
                        );
                      }
                      return (
                        <td key={d.iso} className="border-r border-forest/10 p-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              onRoomsChange?.([room.id]);
                              onRoomChange?.(room.id);
                              onSelectRange(d.iso, addDaysIso(d.iso, 1));
                            }}
                            title={`Book ${room.name} starting ${d.iso}`}
                            className="h-8 w-full rounded bg-transparent transition-colors hover:bg-forest/10"
                            aria-label={`Select ${room.name} on ${d.iso}`}
                          />
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* VIEW B: Interactive Month Grid */
        <div className="mt-4">
          <div className="grid grid-cols-7 gap-1 text-center text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink/55">
            {WEEKDAYS.map((w) => (
              <div key={w} className="py-1.5">
                {w}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1.5">
            {cells.map((cell) => {
              const isPast = Boolean(minDate && cell.iso < minDate);
              const occupied = nightMap.get(cell.iso);
              const isCheckOutMorning = checkOutMorningSet.has(cell.iso);
              const isSelectedStart = safeCheckIn === cell.iso;
              const isSelectedEnd = safeCheckOut === cell.iso;
              const activeEnd = safeCheckOut || previewEnd;
              const isInRange = Boolean(safeCheckIn && activeEnd && cell.iso > safeCheckIn && cell.iso < activeEnd);

              const validCheckOutBoundary =
                Boolean(safeCheckIn && !safeCheckOut && cell.iso > safeCheckIn) && !rangeHasConflict(safeCheckIn, cell.iso);

              const disabled = isPast || (Boolean(occupied) && !validCheckOutBoundary && mode === 'customer');
              const adminStatus = occupied && isAdminBooking(occupied) ? occupied.status : null;

              let cellStyle =
                'border border-forest/12 bg-paper text-ink hover:border-forest/45 hover:bg-mist/70';

              if (!cell.inMonth) {
                cellStyle = 'border border-transparent bg-transparent text-ink/35 hover:bg-mist/40';
              }
              if (isPast) {
                cellStyle = 'border border-transparent bg-mist/35 text-ink/30 cursor-not-allowed';
              } else if (occupied && !validCheckOutBoundary) {
                if (mode === 'admin') {
                  if (adminStatus === 'confirmed') {
                    cellStyle = 'border border-forest bg-forest text-cream hover:opacity-90';
                  } else if (adminStatus === 'pending') {
                    cellStyle = 'border border-[#d97706] bg-lantern/85 text-forest-deep hover:opacity-90';
                  } else {
                    cellStyle = 'border border-stone bg-stone/85 text-cream hover:opacity-90';
                  }
                } else {
                  cellStyle =
                    'border border-[#a33a2b]/20 bg-[#f7e9e6] text-[#8d3b2f]/65 line-through cursor-not-allowed';
                }
              } else if (isSelectedStart || isSelectedEnd) {
                cellStyle = 'border border-forest-deep bg-forest-deep text-cream shadow-sm font-bold';
              } else if (isInRange) {
                cellStyle = 'border border-forest/30 bg-forest/15 text-forest-deep font-semibold';
              } else if (validCheckOutBoundary && occupied) {
                cellStyle =
                  'border border-dashed border-forest bg-mist text-forest-deep hover:bg-forest/15';
              }

              const isToday = cell.iso === today;

              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleDayClick(cell.iso)}
                  onMouseEnter={() => setHoverDate(cell.iso)}
                  onMouseLeave={() => setHoverDate('')}
                  aria-label={`${cell.iso}${occupied ? (mode === 'admin' && isAdminBooking(occupied) ? ` ${occupied.status} ${occupied.guestName}` : ' unavailable') : ' available'}`}
                  title={
                    occupied
                      ? mode === 'admin' && isAdminBooking(occupied)
                        ? `${occupied.guestName} (${occupied.status}) · Click to view`
                        : validCheckOutBoundary
                          ? 'Available as check-out date'
                          : 'Booked / Unavailable'
                      : isCheckOutMorning
                        ? 'Previous guest checks out morning — available for check-in'
                        : 'Available'
                  }
                  className={`relative flex min-h-[3rem] flex-col items-center justify-center rounded-xl p-1 text-sm transition-all sm:min-h-[3.4rem] ${cellStyle} ${
                    isToday ? 'ring-2 ring-lantern ring-offset-1' : ''
                  }`}
                >
                  <span className="leading-none">{cell.day}</span>
                  {isSelectedStart && (
                    <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-lantern">In</span>
                  )}
                  {isSelectedEnd && (
                    <span className="mt-1 text-[9px] font-bold uppercase tracking-wider text-lantern">Out</span>
                  )}
                  {!isSelectedStart && !isSelectedEnd && occupied && mode === 'admin' && isAdminBooking(occupied) && (
                    <span className="mt-1 max-w-full truncate px-0.5 text-[9px] font-semibold leading-none opacity-90">
                      {occupied.status === 'blocked' ? (
                        <Lock className="inline h-2.5 w-2.5" />
                      ) : (
                        occupied.guestName.split(' ')[0]
                      )}
                    </span>
                  )}
                  {!isSelectedStart && !isSelectedEnd && !occupied && isCheckOutMorning && !isPast && (
                    <span className="mt-1 text-[9px] font-medium text-moss">2pm+</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-forest/10 pt-3 text-xs text-ink/70">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border border-forest/20 bg-paper" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-forest-deep" />
            Selected
          </span>
          {mode === 'customer' ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-[#a33a2b]/25 bg-[#f7e9e6]" />
              Booked
            </span>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-forest" />
                Confirmed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-lantern" />
                Pending
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-stone" />
                Blocked
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
