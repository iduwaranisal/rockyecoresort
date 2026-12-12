'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gallery as defaultGallery, galleryFilters, type ImageCategory } from '@/data/images';
import type { GalleryDoc } from '@/lib/types';
import SmartImage from './SmartImage';

export default function GalleryGrid({ items: propItems }: { items?: GalleryDoc[] }) {
  const source =
    propItems && propItems.length > 0
      ? propItems
      : defaultGallery.map((g, i) => ({
          id: `g-${i}`,
          src: g.src,
          w: g.w,
          h: g.h,
          alt: g.alt,
          category: g.category,
          caption: g.caption,
          active: true,
          order: i + 1,
        }));

  const [filter, setFilter] = useState<'all' | ImageCategory>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const items = filter === 'all' ? source : source.filter((g) => g.category === filter);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Tab') {
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-lightbox-control]'));
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : items[openIndex];

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter photos">
        {galleryFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${
              filter === f.id
                ? 'border-forest bg-forest text-cream'
                : 'border-forest/20 bg-[#fffdf8] text-forest-deep hover:border-forest/50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.li
              layout
              key={g.id || g.src}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setOpenIndex(i);
                }}
                className="group relative block w-full overflow-hidden rounded-2xl border border-forest/10 bg-sand"
                aria-label={`Open photo: ${g.caption}`}
              >
                <SmartImage
                  src={g.src}
                  alt={g.alt}
                  width={g.w}
                  height={g.h}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/80 to-transparent p-4 pt-10 text-left text-sm text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {g.caption}
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[90] flex flex-col bg-forest-deep/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <div className="flex items-center justify-between px-5 py-4 text-cream" onClick={(e) => e.stopPropagation()}>
              <p className="text-sm tabular-nums text-cream/70">
                {(openIndex ?? 0) + 1} / {items.length}
              </p>
              <button
                ref={closeBtn}
                data-lightbox-control
                type="button"
                onClick={close}
                aria-label="Close photo viewer"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-forest-deep"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={current.src}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex max-h-full max-w-full flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <SmartImage
                    src={current.src}
                    alt={current.alt}
                    width={current.w}
                    height={current.h}
                    sizes="90vw"
                    quality={85}
                    className="max-h-[72svh] w-auto max-w-full rounded-xl object-contain"
                  />
                  <figcaption className="mt-4 text-center text-sm text-cream/85">{current.caption}</figcaption>
                </motion.figure>
              </AnimatePresence>

              <button
                data-lightbox-control
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous photo"
                className="glass-dark absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-cream transition-colors hover:bg-cream hover:text-forest-deep sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                data-lightbox-control
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next photo"
                className="glass-dark absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-cream transition-colors hover:bg-cream hover:text-forest-deep sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="h-6" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
