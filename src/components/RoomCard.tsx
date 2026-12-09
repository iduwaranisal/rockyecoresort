import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { ratesPrompt, type Room } from '@/data/rooms';

interface RoomCardProps {
  room: Room;
  /** Show the full description and every feature (stay page) or a compact card (home page). */
  detailed?: boolean;
}

export default function RoomCard({ room, detailed = false }: RoomCardProps) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden rounded-bl-[1.25rem] rounded-br-[3rem] rounded-tl-[3rem] rounded-tr-[1.25rem]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={room.photo.src}
          alt={room.photo.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
        <span className="glass-dark absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-cream">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          Plan no. {room.mapNo}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-serif text-3xl font-medium leading-tight text-forest-deep">{room.name}</h3>
        <p className="mt-1.5 text-sm font-medium text-moss">{room.summary}</p>
        {detailed && <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/75">{room.description}</p>}

        <ul className="mb-8 mt-5 grid gap-2 text-sm text-ink/80">
          {room.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-forest/10 pt-6">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink/55">Rates</p>
            <p className="font-serif text-2xl font-semibold leading-tight text-forest">{ratesPrompt}</p>
            <p className="text-xs text-ink/55">Ask about availability</p>
          </div>
          <Link
            href={`/contact?stay=${room.id}#enquire`}
            className="btn btn-ghost min-h-11 px-5"
            aria-label={`Enquire about ${room.name}`}
          >
            Enquire
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
