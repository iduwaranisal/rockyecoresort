import Image from 'next/image';
import type { Photo } from '@/data/images';
import Reveal from './Reveal';
import WaveDivider from './WaveDivider';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
  photo: Photo;
  focal?: string;
}

/** Compact full-bleed hero used at the top of every inner page. */
export default function PageHero({ eyebrow, title, intro, photo, focal = '50% 50%' }: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[26rem] items-end overflow-hidden bg-forest-deep text-cream sm:min-h-[32rem] lg:min-h-[36rem]">
      <Image
        src={photo.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
        style={{ objectPosition: focal }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/95 via-forest-deep/45 to-forest-deep/70" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_70%,rgba(8,26,20,0.55),transparent_70%)]" />
      <div className="container-page w-full pb-16 pt-36 sm:pb-24">
        <Reveal y={18}>
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.1} y={30}>
        <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-bold leading-[1.06] tracking-[-0.015em] text-white text-shadow-hero sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        </Reveal>
        <Reveal delay={0.22}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">{intro}</p>
        </Reveal>
      </div>
      <WaveDivider edge="bottom" tone="text-paper" />
    </section>
  );
}
