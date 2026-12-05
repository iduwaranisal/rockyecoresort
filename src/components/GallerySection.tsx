'use client';

import { useEffect, useState } from 'react';
import { GALLERY_PHOTOS, GalleryPhoto } from '@/data/resortData';

type FilterCat = 'all' | GalleryPhoto['cat'];

export default function GallerySection() {
  const [filter, setFilter] = useState<FilterCat>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activePhotos =
    filter === 'all' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.cat === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + activePhotos.length) % activePhotos.length));
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % activePhotos.length));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, activePhotos.length]);

  const filters: { id: FilterCat; label: string }[] = [
    { id: 'all', label: `All Photos (${GALLERY_PHOTOS.length})` },
    { id: 'villa', label: 'Villa & Grounds' },
    { id: 'rooms', label: 'Rooms & Interiors' },
    { id: 'rock', label: 'Sky Perch & Rock' },
    { id: 'pool', label: 'Pool & Nature' },
  ];

  return (
    <section className="bg-forest-dark py-16 sm:py-24" id="gallery">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12" data-reveal="up">
          <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 sm:before:w-10 before:bg-brand-gold">
            Visual Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3 mb-3 leading-tight">
            30 Moments Across Stone &amp; Jungle
          </h2>
          <p className="text-sm sm:text-base text-[#f5f3ee]/70">
            Authentic photography from our Booking.com &amp; Facebook archives — tap any image to inspect full screen.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setLightboxIdx(null);
              }}
              className={`rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                filter === f.id
                  ? 'bg-brand-gold text-abyss border-brand-gold shadow-md'
                  : 'bg-white/5 text-[#f5f3ee]/75 border-white/10 hover:border-brand-gold/50 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
          {activePhotos.map((photo, idx) => (
            <div
              key={`${photo.src}-${idx}`}
              role="button"
              tabIndex={0}
              aria-label={photo.caption}
              onClick={() => setLightboxIdx(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIdx(idx);
                }
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl border border-white/10 bg-[#091519] cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pt-6 pb-2.5 text-[11px] sm:text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {photo.caption}
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && activePhotos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050d11]/95 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightboxIdx(null)}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-2xl text-white transition-colors hover:bg-brand-gold hover:text-abyss cursor-pointer"
          >
            &times;
          </button>
          <button
            type="button"
            aria-label="Previous"
            onClick={() =>
              setLightboxIdx((lightboxIdx - 1 + activePhotos.length) % activePhotos.length)
            }
            className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-full bg-white/15 text-2xl text-white transition-colors hover:bg-brand-gold hover:text-abyss cursor-pointer"
          >
            &#8249;
          </button>
          <div className="w-full max-w-5xl text-center px-8 sm:px-14">
            <img
              src={activePhotos[lightboxIdx].src}
              alt={activePhotos[lightboxIdx].caption}
              className="mx-auto max-h-[76vh] rounded-xl sm:rounded-2xl shadow-2xl object-contain"
            />
            <p className="mt-3 text-xs sm:text-sm text-[#f5f3ee]/80">
              {activePhotos[lightboxIdx].caption} ({lightboxIdx + 1} / {activePhotos.length})
            </p>
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % activePhotos.length)}
            className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-full bg-white/15 text-2xl text-white transition-colors hover:bg-brand-gold hover:text-abyss cursor-pointer"
          >
            &#8250;
          </button>
        </div>
      )}
    </section>
  );
}
