import type { Metadata } from 'next';
import GalleryGrid from '@/components/GalleryGrid';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { photos } from '@/data/images';
import { getGallery, getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photographs of Rocky Life Eco Resort: timber villas, the stone pool, the pavilion on the rock and evenings in the forest.',
  alternates: { canonical: '/gallery' },
};

export default async function GalleryPage() {
  const [gallery, siteConfig] = await Promise.all([getGallery(), getSiteConfig()]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A look around."
        intro="Timber, stone, water and light, from first morning mist to the last lantern."
        photo={photos.pavilionDusk}
        focal="50% 55%"
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <GalleryGrid items={gallery} />
        </div>
      </section>
      <CtaBand siteConfig={siteConfig} />
    </>
  );
}
