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
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="section-header-center" data-reveal="up">
          <span className="eyebrow">Visual Journey</span>
          <h2 className="display-title">30 Moments Across Stone &amp; Jungle</h2>
          <p>
            Authentic photography from our Booking.com &amp; Facebook archives — click any image to inspect full screen.
          </p>
        </div>

        <div className="gallery-filters">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => {
                setFilter(f.id);
                setLightboxIdx(null);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {activePhotos.map((photo, idx) => (
            <div
              key={`${photo.src}-${idx}`}
              className="gallery-item"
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
            >
              <img src={photo.src} alt={photo.caption} loading="lazy" />
              <div className="gallery-caption">{photo.caption}</div>
            </div>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && activePhotos[lightboxIdx] && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close"
            onClick={() => setLightboxIdx(null)}
          >
            &times;
          </button>
          <button
            type="button"
            className="lightbox-prev"
            aria-label="Previous"
            onClick={() =>
              setLightboxIdx((lightboxIdx - 1 + activePhotos.length) % activePhotos.length)
            }
          >
            &#8249;
          </button>
          <div className="lightbox-inner">
            <img src={activePhotos[lightboxIdx].src} alt={activePhotos[lightboxIdx].caption} />
            <p className="lightbox-caption">
              {activePhotos[lightboxIdx].caption} ({lightboxIdx + 1} / {activePhotos.length})
            </p>
          </div>
          <button
            type="button"
            className="lightbox-next"
            aria-label="Next"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % activePhotos.length)}
          >
            &#8250;
          </button>
        </div>
      )}
    </section>
  );
}

