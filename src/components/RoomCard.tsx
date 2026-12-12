'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Droplets,
  MapPin,
  Snowflake,
  Sun,
  Users,
  Wifi,
} from 'lucide-react';
import type { Room } from '@/data/rooms';
import type { PhotoAsset, RoomDoc } from '@/lib/types';
import SmartImage from './SmartImage';
import { formatMoney } from '@/lib/money';

interface RoomCardProps {
  room: Room | RoomDoc;
  detailed?: boolean;
}

export default function RoomCard({ room, detailed = false }: RoomCardProps) {
  const pricePerNight = 'pricePerNight' in room ? room.pricePerNight : 0;
  const weekdayRate = 'weekdayRate' in room ? room.weekdayRate ?? 0 : 0;
  const weekendRate = 'weekendRate' in room ? room.weekendRate ?? 0 : 0;
  const extraGuestRate = 'extraGuestRate' in room ? room.extraGuestRate ?? 0 : 0;
  const currency = 'currency' in room ? room.currency : 'USD';
  const maxGuests = 'maxGuests' in room ? room.maxGuests : 0;
  const specs = 'specs' in room ? room.specs : undefined;
  const temporarilyUnavailable = 'temporarilyUnavailable' in room ? Boolean(room.temporarilyUnavailable) : false;

  const photosList: PhotoAsset[] =
    'gallery' in room && Array.isArray(room.gallery) && room.gallery.length > 0
      ? room.gallery
      : [room.photo];

  const [photoIdx, setPhotoIdx] = useState(0);
  const currentPhoto = photosList[photoIdx % photosList.length] ?? room.photo;

  const hasPublishedRates = pricePerNight > 0 || weekdayRate > 0 || weekendRate > 0;
  const displayBaseRate = weekdayRate > 0 ? weekdayRate : pricePerNight;

  return (
    <article className="card group flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <SmartImage
          src={currentPhoto.src}
          alt={currentPhoto.alt || room.name}
          fill
          sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-forest-deep/20" />

        <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2">
          {temporarilyUnavailable ? (
            <span className="rounded-full bg-[#8d2c1e] px-3 py-1 text-[11px] font-semibold text-white">
              Temporarily Unavailable
            </span>
          ) : (
            currentPhoto.label && (
              <span className="glass-dark rounded-full px-3 py-1 text-[11px] font-semibold text-lantern">
                {currentPhoto.label}
              </span>
            )
          )}
          {photosList.length > 1 && (
            <span className="glass-dark ml-auto rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums text-cream">
              {photoIdx + 1} / {photosList.length}
            </span>
          )}
        </div>

        {photosList.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setPhotoIdx((i) => (i - 1 + photosList.length) % photosList.length)}
              aria-label={`Previous photo of ${room.name}`}
              className="glass-dark absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-cream opacity-90 transition-all hover:bg-cream hover:text-forest-deep"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPhotoIdx((i) => (i + 1) % photosList.length)}
              aria-label={`Next photo of ${room.name}`}
              className="glass-dark absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-cream opacity-90 transition-all hover:bg-cream hover:text-forest-deep"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <span className="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-cream">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Plan no. {room.mapNo}
          </span>
          {maxGuests > 0 && (
            <span className="glass-dark inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-cream">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Up to {maxGuests} guests
            </span>
          )}
        </div>
      </div>

      {detailed && photosList.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto border-b border-forest/10 bg-mist/60 px-4 py-2.5">
          {photosList.map((p, idx) => (
            <button
              key={`${p.src}-${idx}`}
              type="button"
              onClick={() => setPhotoIdx(idx)}
              aria-label={`View ${p.label || `photo ${idx + 1}`}`}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                idx === photoIdx ? 'border-forest ring-1 ring-forest' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <SmartImage src={p.src} alt={p.alt || room.name} fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-serif text-3xl font-medium leading-tight text-forest-deep">{room.name}</h3>
        <p className="mt-1.5 text-sm font-medium text-moss">{room.summary}</p>
        {detailed && <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/75">{room.description}</p>}

        {specs && (
          <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-forest/10 bg-mist/50 p-3.5 text-xs text-forest-deep sm:grid-cols-3">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Users className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
              {maxGuests} Guests
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BedDouble className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
              {specs.bedrooms} {specs.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Bath className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
              En-suite Bath
            </span>
            {specs.hasHotWater && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Droplets className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                Hot Water
              </span>
            )}
            {specs.hasWifi && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Wifi className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                Free Wi-Fi
              </span>
            )}
            {specs.hasBalcony && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Sun className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                Private Balcony
              </span>
            )}
            {specs.hasAC && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Snowflake className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                Air Conditioning
              </span>
            )}
            {specs.breakfastIncluded && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Coffee className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                Breakfast Included
              </span>
            )}
          </div>
        )}

        {detailed && specs && (
          <p className="mt-3 text-xs text-ink/65">
            <strong>Sleeping:</strong> {specs.beds} · <strong>Bath:</strong> {specs.bathroom}
          </p>
        )}

        <ul className="mb-7 mt-4 grid gap-2 text-sm text-ink/80">
          {room.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-5">
          <div>
            {hasPublishedRates ? (
              <>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/55">From</p>
                <p className="font-sans text-3xl font-bold leading-tight tracking-tight text-forest">
                  {formatMoney(displayBaseRate, currency)}
                  <span className="text-sm font-medium text-ink/55"> / night</span>
                </p>
                <p className="text-xs text-ink/60">
                  {weekendRate > 0 && weekendRate !== displayBaseRate
                    ? `Fri and Sat ${formatMoney(weekendRate, currency)} · `
                    : ''}
                  {extraGuestRate > 0 ? `extra guest ${formatMoney(extraGuestRate, currency)} · ` : ''}
                  indicative rate
                </p>
              </>
            ) : (
              <>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/55">Rates</p>
                <p className="font-serif text-2xl font-semibold leading-tight text-forest">Request Rates</p>
                <p className="text-xs text-ink/55">Confirmed upon date selection</p>
              </>
            )}
          </div>

          {temporarilyUnavailable ? (
            <span className="inline-flex min-h-11 items-center rounded-full border border-[#a33a2b]/30 bg-[#fdf1ef] px-5 text-xs font-semibold text-[#8d2c1e]">
              Unavailable
            </span>
          ) : (
            <Link
              href={`/booking?stay=${room.id}`}
              className="btn btn-primary min-h-11 px-5 text-xs sm:text-sm"
              aria-label={`Book ${room.name}`}
            >
              Book Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
