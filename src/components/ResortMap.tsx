'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { categoryMeta, mapPoints, type MapCategory, type MapPoint } from '@/data/map';

const W = 760;
const H = 520;

/** Stylised rock outcrops. Purely decorative, placed to echo the survey plan. */
const rocks = [
  { cx: 236, cy: 72, rx: 66, ry: 24, r: -12 },
  { cx: 262, cy: 188, rx: 46, ry: 28, r: 20 },
  { cx: 410, cy: 200, rx: 86, ry: 62, r: -8 },
  { cx: 590, cy: 214, rx: 44, ry: 34, r: 14 },
  { cx: 640, cy: 310, rx: 52, ry: 30, r: -18 },
  { cx: 560, cy: 372, rx: 56, ry: 28, r: 8 },
  { cx: 470, cy: 340, rx: 38, ry: 26, r: -20 },
  { cx: 205, cy: 332, rx: 38, ry: 30, r: 28 },
  { cx: 480, cy: 462, rx: 42, ry: 22, r: -6 },
  { cx: 620, cy: 70, rx: 50, ry: 24, r: 10 },
];

/** Deterministic organic outline: jittered radii smoothed with a closed Catmull-Rom spline. */
function blob(cx: number, cy: number, rx: number, ry: number, seed: number): string {
  const n = 10;
  let s = seed * 9301 + 49297;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.78 + rand() * 0.42;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k] as const;
  });
  const at = (i: number) => pts[(i + n) % n];
  let d = `M${at(0)[0].toFixed(1)} ${at(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}

const rockPaths = rocks.map((r, i) => blob(r.cx, r.cy, r.rx, r.ry, i + 3));

const categories = Object.keys(categoryMeta) as MapCategory[];

export default function ResortMap() {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const [selectedId, setSelectedId] = useState<string>('pool');
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [filter, setFilter] = useState<MapCategory | 'all'>('all');

  const selected = mapPoints.find((p) => p.id === selectedId) ?? mapPoints[0];
  const labelled = mapPoints.find((p) => p.id === (hoverId ?? selectedId)) ?? selected;
  const visible = (p: MapPoint) => filter === 'all' || p.category === filter;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      {/* map */}
      <div className="min-w-0 lg:col-span-8">
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter map points">
          {(['all', ...categories] as const).map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-forest bg-forest text-cream'
                    : 'border-forest/20 bg-paper text-forest-deep hover:border-forest/50'
                }`}
              >
                {c !== 'all' && (
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: categoryMeta[c].color }} aria-hidden="true" />
                )}
                {c === 'all' ? 'All places' : categoryMeta[c].label}
              </button>
            );
          })}
        </div>

        <div className="relative overflow-hidden rounded-bl-[1.25rem] rounded-br-[1.25rem] rounded-tl-[3.5rem] rounded-tr-[1.25rem] border border-forest/15 bg-[#efe6d0] shadow-[0_30px_70px_-45px_rgba(18,52,42,0.7)]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="group"
            aria-label="Illustrated map of the resort grounds with 13 numbered places"
            className="block h-auto w-full"
          >
            <defs>
              <radialGradient id={`${uid}-ground`} cx="45%" cy="40%" r="75%">
                <stop offset="0%" stopColor="#f6f0df" />
                <stop offset="100%" stopColor="#e4d9bd" />
              </radialGradient>
              <linearGradient id={`${uid}-rock`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8b8d86" />
                <stop offset="100%" stopColor="#5f625d" />
              </linearGradient>
              <pattern id={`${uid}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#2e3236" strokeOpacity="0.16" strokeWidth="1.2" />
              </pattern>
              <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#12342a" floodOpacity="0.35" />
              </filter>
            </defs>

            <rect width={W} height={H} fill={`url(#${uid}-ground)`} />

            {/* contour lines */}
            <g fill="none" stroke="#1c4b3a" strokeOpacity="0.09" strokeWidth="1.3">
              <path d="M30 150 C140 90 250 40 400 56 S640 40 740 96" />
              <path d="M24 214 C150 150 270 104 410 120 S650 108 744 170" />
              <path d="M20 290 C150 236 290 190 430 206 S660 196 748 250" />
              <path d="M20 372 C160 320 300 290 440 300 S670 296 750 330" />
              <path d="M30 450 C170 410 310 392 450 396 S680 400 750 420" />
            </g>

            {/* the land parcel */}
            <path
              d="M96 40 L440 28 L640 36 L738 70 L744 250 L690 372 L590 470 L330 482 L140 470 L64 410 L72 230 Z"
              fill="#fbf7ec"
              fillOpacity="0.55"
              stroke="#1c4b3a"
              strokeOpacity="0.45"
              strokeWidth="1.6"
              strokeDasharray="7 6"
            />

            {/* roads */}
            <g fill="none" strokeLinecap="round">
              <path d="M24 70 C38 180 48 280 52 366 C56 430 90 484 120 520" stroke="#cdbf9c" strokeWidth="16" />
              <path d="M52 366 C140 360 220 380 300 430 C340 456 380 470 420 500" stroke="#d6c9a8" strokeWidth="10" />
              <path d="M24 70 C38 180 48 280 52 366 C56 430 90 484 120 520" stroke="#fbf7ec" strokeWidth="2" strokeDasharray="10 12" />
            </g>
            <text x="30" y="224" fontSize="11" fill="#6b3f2a" fillOpacity="0.75" letterSpacing="2.5" transform="rotate(-86 30 224)">
              PITUWALA ROAD
            </text>
            <text x="560" y="500" fontSize="10" fill="#6b3f2a" fillOpacity="0.6" letterSpacing="2">
              TO THE VILLAGE
            </text>

            {/* meditation zone */}
            <ellipse cx="660" cy="150" rx="86" ry="82" fill="#7a7d36" fillOpacity="0.1" stroke="#7a7d36" strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="3 6" />

            {/* garden strip */}
            <path d="M330 440 C360 424 400 414 440 418 L440 446 C400 450 362 458 330 470 Z" fill="#4c7a3a" fillOpacity="0.2" />

            {/* rocks */}
            {rockPaths.map((d, i) => (
              <g key={i}>
                <path d={d} fill={`url(#${uid}-rock)`} fillOpacity="0.42" />
                <path d={d} fill={`url(#${uid}-hatch)`} />
                <path d={d} fill="none" stroke="#2e3236" strokeOpacity="0.32" strokeWidth="1.2" strokeLinejoin="round" />
              </g>
            ))}
            {/* cave mouth on the big rock */}
            <path d="M386 232 q16 -26 34 0 z" fill="#2e3236" fillOpacity="0.6" />

            {/* pool */}
            <ellipse cx="236" cy="136" rx="30" ry="17" fill="#7fb7bf" stroke="#3f7f8a" strokeWidth="1.8" />
            <path d="M222 134 q8 -5 16 0 t16 0" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.4" />

            {/* compass */}
            <g transform="translate(700 470)" fill="none" stroke="#1c4b3a" strokeOpacity="0.7">
              <circle r="20" strokeWidth="1.2" />
              <path d="M0 -16 L5 4 L0 0 L-5 4 Z" fill="#1c4b3a" fillOpacity="0.75" />
              <text y="-26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1c4b3a" stroke="none">N</text>
            </g>

            {/* points */}
            {mapPoints.map((p) => {
              const isSel = p.id === selectedId;
              const dim = !visible(p);
              const color = categoryMeta[p.category].color;
              return (
                <g
                  key={p.id}
                  transform={`translate(${p.x} ${p.y})`}
                  role="button"
                  tabIndex={dim ? -1 : 0}
                  aria-label={`${p.n}. ${p.name}`}
                  aria-pressed={isSel}
                  aria-hidden={dim}
                  onClick={() => !dim && setSelectedId(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(p.id);
                    }
                  }}
                  onMouseEnter={() => setHoverId(p.id)}
                  onMouseLeave={() => setHoverId(null)}
                  onFocus={() => setHoverId(p.id)}
                  onBlur={() => setHoverId(null)}
                  style={{ cursor: dim ? 'default' : 'pointer', opacity: dim ? 0.16 : 1, transition: 'opacity 0.4s' }}
                  className="outline-none focus-visible:[&_circle.ring]:stroke-lantern"
                >
                  {isSel && !reduce && <circle r="16" fill={color} fillOpacity="0.5" className="pulse-ring" />}
                  <circle r="26" fill="transparent" />
                  <circle
                    className="ring"
                    r={isSel ? 17 : 14.5}
                    fill={color}
                    stroke="#fbf7ec"
                    strokeWidth={isSel ? 3.5 : 2.5}
                    filter={`url(#${uid}-soft)`}
                    style={{ transition: 'r 0.3s' }}
                  />
                  <text textAnchor="middle" dy="5" fontSize="14" fontWeight="700" fill="#fbf7ec" style={{ pointerEvents: 'none' }}>
                    {p.n}
                  </text>
                </g>
              );
            })}

            {/* floating label for hovered or selected point */}
            {visible(labelled) && (
              <g
                transform={`translate(${Math.min(Math.max(labelled.x, 96), W - 96)} ${labelled.y < 200 ? labelled.y + 36 : labelled.y - 32})`}
                style={{ pointerEvents: 'none' }}
              >
                <rect x="-92" y="-15" width="184" height="30" rx="15" fill="#12342a" fillOpacity="0.92" />
                <text textAnchor="middle" dy="4.5" fontSize="12.5" fontWeight="600" fill="#f0e8d8">
                  {labelled.name}
                </text>
              </g>
            )}
          </svg>
          <p className="absolute bottom-3 left-4 rounded-full bg-paper/80 px-3 py-1 text-[0.68rem] font-medium text-ink/60 backdrop-blur">
            Illustrative map, not to scale
          </p>
        </div>

        {/* list: the tappable alternative to the small markers on phones */}
        <ul className="no-scrollbar -mx-5 mt-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" aria-label="All places">
          {mapPoints.map((p) => {
            const active = p.id === selectedId;
            const dim = !visible(p);
            return (
              <li key={p.id} className="snap-start">
                <button
                  type="button"
                  disabled={dim}
                  onClick={() => setSelectedId(p.id)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-full border px-3.5 text-sm transition-all ${
                    active
                      ? 'border-forest bg-forest text-cream'
                      : 'border-forest/20 bg-[#fffdf8] text-forest-deep hover:border-forest/50'
                  } ${dim ? 'opacity-30' : ''}`}
                >
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.7rem] font-bold text-cream"
                    style={{ background: categoryMeta[p.category].color }}
                  >
                    {p.n}
                  </span>
                  {p.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* detail panel */}
      <div className="min-w-0 lg:col-span-4">
        <div className="glass sticky top-28 overflow-hidden rounded-bl-[1.25rem] rounded-br-[3.5rem] rounded-tl-[3.5rem] rounded-tr-[1.25rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={selected.photo.src}
                  alt={selected.nearby ? '' : selected.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: selected.focal ?? '50% 50%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
                <span
                  className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full border-2 border-paper text-sm font-bold text-cream shadow-lg"
                  style={{ background: categoryMeta[selected.category].color }}
                  aria-hidden="true"
                >
                  {selected.n}
                </span>
                {selected.nearby && (
                  <span className="glass-dark absolute bottom-3 right-3 rounded-full px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-cream">
                    A view of the estate
                  </span>
                )}
              </div>
              <div className="p-6 sm:p-7">
                <span
                  className="inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em]"
                  style={{ color: categoryMeta[selected.category].color }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: categoryMeta[selected.category].color }} />
                  {categoryMeta[selected.category].label}
                </span>
                <h3 className="mt-2 font-serif text-3xl font-medium text-forest-deep">
                  <span className="text-ink/35">{String(selected.n).padStart(2, '0')}</span> {selected.name}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/75">{selected.text}</p>
                {selected.category === 'stay' && (
                  <Link href="/stay" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:gap-3 transition-all">
                    See our stays <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
