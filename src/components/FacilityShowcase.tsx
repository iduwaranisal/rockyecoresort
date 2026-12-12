'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Flame,
  Leaf,
  MapPin,
  Mountain,
  Sparkles,
  Trees,
  UtensilsCrossed,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import { facilities as defaultFacilities } from '@/data/facilities';
import type { FacilityDoc, FacilityIconName } from '@/lib/types';
import Reveal from './Reveal';
import SmartImage from './SmartImage';
import WaveDivider from './WaveDivider';

const ease = [0.22, 1, 0.36, 1] as const;

const ICON_MAP: Record<FacilityIconName, LucideIcon> = {
  Mountain,
  Waves,
  UtensilsCrossed,
  Flame,
  Trees,
  Coffee,
  Leaf,
  Sparkles,
};

export default function FacilityShowcase({ facilities }: { facilities?: FacilityDoc[] }) {
  const list =
    facilities && facilities.length > 0
      ? facilities
      : defaultFacilities.map((f, i) => ({
          id: f.id,
          label: f.label,
          kicker: f.kicker,
          title: f.title,
          text: f.text,
          highlights: f.highlights,
          icon: (f.id === 'stone-pool'
            ? 'Waves'
            : f.id === 'pavilion-dining'
              ? 'UtensilsCrossed'
              : f.id === 'evenings'
                ? 'Flame'
                : f.id === 'rainforest'
                  ? 'Trees'
                  : f.id === 'artisan-tea'
                    ? 'Coffee'
                    : f.id === 'stillness'
                      ? 'Leaf'
                      : 'Mountain') as FacilityIconName,
          photo: f.photo ?? null,
          focal: f.focal,
          mapNo: f.mapNo,
          href: f.href,
          active: true,
          order: i + 1,
        }));

  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement | null>(null);
  const count = list.length;
  const active = list[index % count];
  const ActiveIcon = ICON_MAP[active.icon] ?? Sparkles;
  void ActiveIcon;

  const select = (next: number, focus = false) => {
    const i = (next + count) % count;
    setIndex(i);
    const tab = tabRefs.current[i];
    if (tab) {
      const el = listRef.current;
      if (el && el.scrollWidth > el.clientWidth) {
        el.scrollTo({
          left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2,
          behavior: reduce ? 'auto' : 'smooth',
        });
      }
      if (focus) tab.focus({ preventScroll: true });
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      select(index + 1, true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      select(index - 1, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      select(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      select(count - 1, true);
    }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -450) select(index + 1);
    else if (info.offset.x > 60 || info.velocity.x > 450) select(index - 1);
  };

  const t = reduce ? { duration: 0 } : { duration: 0.7, ease };

  return (
    <section id="facilities" className="relative isolate overflow-hidden bg-emerald-night text-cream">
      <WaveDivider edge="top" tone="text-paper" />
      <WaveDivider edge="bottom" tone="text-paper" variant="b" />
      <div className="pointer-events-none absolute -left-32 top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-lantern/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_0%,rgba(76,122,58,0.28),transparent_55%)]" />

      <div className="container-page py-28 sm:py-36">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal y={16}>
              <span className="eyebrow eyebrow-light">Facilities and experiences</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.06] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.4rem]">
                Everything the estate holds, <span className="italic text-lantern">in one place.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 text-base leading-relaxed text-cream/75 sm:text-lg">
                From the open deck above the trees to the handmade tea factory. Choose a place to see what it is like.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/explore"
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-cream/25 px-5 text-sm font-semibold text-cream transition-colors duration-300 hover:border-lantern/70 hover:text-lantern"
            >
              <MapPin className="h-4 w-4 text-lantern" aria-hidden="true" />
              Open the resort map
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-4" y={20}>
            <div
              ref={listRef}
              role="tablist"
              aria-label="Resort facilities and experiences"
              onKeyDown={onKeyDown}
              className="relative -mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:snap-none lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {list.map((f, i) => {
                const on = i === index;
                const Icon = ICON_MAP[f.icon] ?? Sparkles;
                return (
                  <button
                    key={f.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`facility-tab-${f.id}`}
                    aria-selected={on}
                    aria-controls="facility-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => select(i)}
                    className={`relative inline-flex min-h-11 shrink-0 snap-center items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-left text-sm font-semibold transition-colors duration-300 lg:w-full lg:rounded-2xl lg:px-5 lg:py-4 lg:text-base ${
                      on ? 'text-white' : 'text-cream/65 hover:text-cream'
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="facility-active"
                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 36 }}
                        className="absolute inset-0 -z-10 rounded-full border border-lantern/55 bg-cream/[0.09] lg:rounded-2xl"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`hidden font-display text-sm font-bold tabular-nums lining-nums transition-colors duration-300 lg:inline ${
                        on ? 'text-lantern' : 'text-cream/35'
                      }`}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Icon className={`h-4 w-4 shrink-0 lg:h-5 lg:w-5 ${on ? 'text-lantern' : 'text-cream/50'}`} strokeWidth={1.6} aria-hidden="true" />
                    <span className="lg:flex-1 lg:whitespace-normal">{f.label}</span>
                    <ChevronRight
                      className={`ml-auto hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block ${
                        on ? 'translate-x-0 text-lantern opacity-100' : '-translate-x-1 opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-8" delay={0.1} y={24}>
            <div
              role="tabpanel"
              id="facility-panel"
              aria-labelledby={`facility-tab-${active.id}`}
              tabIndex={0}
              className="overflow-hidden rounded-3xl border border-cream/15 bg-forest-deep/60 shadow-[0_50px_90px_-50px_rgba(0,0,0,0.9)] focus-visible:outline-lantern"
            >
              <motion.div
                drag={reduce ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                dragSnapToOrigin
                onDragEnd={onDragEnd}
                className="relative aspect-[4/3] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[16/10] lg:aspect-[2/1]"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active.id}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.9, ease }}
                  >
                    {active.photo ? (
                      <SmartImage
                        src={active.photo.src}
                        alt={active.photo.alt}
                        fill
                        draggable={false}
                        sizes="(min-width: 1024px) 62vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: active.focal ?? '50% 50%' }}
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_50%_40%,#2a5a45,#122b22_70%)]">
                        <Image
                          src="/brand/logo-badge.jpg"
                          alt=""
                          width={200}
                          height={200}
                          className="h-32 w-32 rounded-[1.75rem] opacity-90 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] ring-1 ring-cream/25 sm:h-40 sm:w-40"
                        />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-night/85 via-emerald-night/10 to-emerald-night/30" />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
                  <span className="glass-dark rounded-full px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-lantern">
                    {active.kicker}
                  </span>
                  {active.mapNo && (
                    <span className="glass-dark rounded-full px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-cream">
                      On the map, no. {active.mapNo}
                    </span>
                  )}
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
                  <p className="font-display text-sm font-bold tabular-nums lining-nums text-cream/80" aria-live="polite">
                    <span className="text-lantern">{String(index + 1).padStart(2, '0')}</span>
                    <span className="mx-1.5 text-cream/35">/</span>
                    {String(count).padStart(2, '0')}
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => select(index - 1)}
                      aria-label="Previous place"
                      className="glass-dark grid h-11 w-11 place-items-center rounded-full text-cream transition-colors duration-300 hover:border-lantern/60 hover:text-lantern"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => select(index + 1)}
                      aria-label="Next place"
                      className="glass-dark grid h-11 w-11 place-items-center rounded-full text-cream transition-colors duration-300 hover:border-lantern/60 hover:text-lantern"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>

              <div className="relative grid">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={t}
                    className="p-6 sm:p-9"
                  >
                    <div className="grid gap-x-10 gap-y-7 xl:grid-cols-12">
                      <div className="xl:col-span-7">
                        <h3 className="font-display text-[1.75rem] font-bold leading-tight text-white sm:text-[2.1rem]">
                          {active.title}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-cream/80">{active.text}</p>
                      </div>
                      <ul className="grid content-start gap-3 xl:col-span-5 xl:row-span-2 xl:pt-2">
                        {active.highlights.map((h) => (
                          <li key={h} className="border-l-2 border-lantern/60 pl-4 text-sm leading-snug text-cream/90">
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="xl:col-span-7 xl:-mt-2">
                        <Link
                          href={active.href}
                          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cream underline decoration-lantern/60 underline-offset-8 transition-colors hover:text-lantern"
                        >
                          Read more
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
