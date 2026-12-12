'use client';

import Link from 'next/link';
import { getImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { heroSlides as defaultSlides, heroStats as defaultStats } from '@/data/hero';
import type { HeroSlideConfig, HeroStatConfig } from '@/lib/types';
import CountUp from './CountUp';
import WaveDivider from './WaveDivider';

const INTERVAL = 7000;

function SlideImage({ slide, index, active }: { slide: HeroSlideConfig; index: number; active: boolean }) {
  const isDynamicDesktop = slide.desktop.src.startsWith('/api/') || slide.desktop.src.startsWith('http');
  const common = { fill: true as const, sizes: '100vw', quality: 75, priority: index === 0 };
  const desktop = getImageProps({
    ...common,
    unoptimized: isDynamicDesktop,
    src: slide.desktop.src,
    alt: slide.desktop.alt,
  });
  const isDynamicMobile = slide.mobile
    ? slide.mobile.src.startsWith('/api/') || slide.mobile.src.startsWith('http')
    : false;
  const mobile = slide.mobile
    ? getImageProps({ ...common, unoptimized: isDynamicMobile, src: slide.mobile.src, alt: slide.mobile.alt })
    : null;
  const { alt: _alt, ...imgProps } = desktop.props;
  void _alt;

  return (
    <div
      aria-hidden={!active}
      className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${active ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className={`absolute inset-0 ${active ? 'kenburns' : ''}`}>
        <picture>
          {mobile && <source media="(max-width: 767px)" srcSet={mobile.props.srcSet} sizes="100vw" />}
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            {...imgProps}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: slide.focal ?? '50% 50%', color: 'transparent' }}
          />
        </picture>
      </div>
    </div>
  );
}

export default function Hero({
  slides,
  stats,
}: {
  slides?: HeroSlideConfig[];
  stats?: HeroStatConfig[];
}) {
  const activeSlides: HeroSlideConfig[] = useRef(
    slides && slides.filter((s) => s.active !== false).length > 0
      ? slides.filter((s) => s.active !== false)
      : defaultSlides.map((s, i) => ({
          id: `default-${i}`,
          eyebrow: s.eyebrow,
          headline: s.headline,
          desktop: s.desktop,
          mobile: s.mobile,
          focal: s.focal,
          active: true,
        }))
  ).current;

  const activeStats = stats && stats.length > 0 ? stats : defaultStats;

  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const running = !hovering && !reduce && activeSlides.length > 1;

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % activeSlides.length), INTERVAL);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [running, index, activeSlides.length]);

  const slide = activeSlides[index % activeSlides.length];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Resort highlights"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-forest-deep text-cream sm:justify-end"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="absolute inset-0 -z-10">
        {activeSlides.map((s, i) => (
          <SlideImage key={s.id || s.desktop.src} slide={s} index={i} active={i === index} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06180f]/95 via-[#06180f]/25 to-[#06180f]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06180f]/70 via-[#06180f]/20 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(4,16,10,0.55)_100%)]" />
      </div>

      <div className="container-page w-full pb-24 pt-28 sm:pb-32 sm:pt-36 lg:pb-36">
        <div className="mx-auto max-w-4xl text-center sm:mx-0 sm:text-left" aria-live="off">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={reduce ? false : 'hidden'}
              animate="show"
              exit={reduce ? undefined : 'leave'}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
                leave: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${activeSlides.length}`}
            >
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
                  leave: { opacity: 0, y: -10, transition: { duration: 0.35 } },
                }}
                className="eyebrow eyebrow-light text-shadow-hero max-sm:after:h-px max-sm:after:w-8 max-sm:after:bg-current max-sm:after:content-['']"
              >
                {slide.eyebrow}
              </motion.span>
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 34, filter: 'blur(6px)' },
                  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } },
                  leave: { opacity: 0, y: -14, filter: 'blur(4px)', transition: { duration: 0.4 } },
                }}
                className="text-shadow-hero mt-5 text-balance font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl lg:text-[5.2rem]"
              >
                {slide.headline}
              </motion.h1>
            </motion.div>
          </AnimatePresence>

          <dl className="mx-auto mt-8 grid w-full max-w-full grid-cols-4 items-stretch divide-x divide-white/35 sm:mx-0 sm:mt-6 sm:inline-flex sm:w-auto">
            {activeStats.map((st, i) => (
              <div key={st.label} className="flex flex-col-reverse items-center justify-end px-1.5 text-center sm:px-7 sm:first:pl-0">
                <dt className="text-shadow-hero mt-1.5 text-[0.5rem] font-semibold uppercase leading-tight tracking-[0.1em] text-cream sm:mt-1 sm:text-[0.64rem] sm:whitespace-nowrap sm:tracking-[0.16em]">
                  {st.label}
                </dt>
                <dd className="text-shadow-hero font-display text-xl font-bold leading-none text-white sm:text-[1.9rem]">
                  <CountUp to={st.value} decimals={st.decimals} delay={0.4 + i * 0.15} />
                  {st.suffix && <span className="text-xs text-lantern sm:text-base">{st.suffix}</span>}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mx-auto mt-8 flex w-full max-w-xs flex-col gap-3 sm:mx-0 sm:mt-6 sm:max-w-none sm:flex-row">
            <Link href="/booking" className="btn btn-light">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Book Your Stay
            </Link>
            <Link href="/stay" className="btn btn-ghost-light border-white/70 bg-black/20 font-semibold text-white">
              See our stays
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <WaveDivider edge="bottom" tone="text-paper" />
    </section>
  );
}
