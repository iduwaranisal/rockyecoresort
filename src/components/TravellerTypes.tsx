import Image from 'next/image';
import { Check, Heart, House, Users, type LucideIcon } from 'lucide-react';
import { photos, type Photo } from '@/data/images';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import WaveDivider from './WaveDivider';

interface Traveller {
  icon: LucideIcon;
  title: string;
  tagline: string;
  text: string;
  points: string[];
  photo: Photo;
  focal: string;
  /** Grid placement on large screens. */
  cell: string;
  /** Corner treatment, varied from card to card. */
  frame: string;
  /** Minimum height when the cards stack on smaller screens. */
  minH: string;
  shape: 'tall' | 'wide' | 'compact';
  delay: number;
}

/**
 * Asymmetric editorial grid (large screens): one tall portrait card on the left, one wide landscape card on the
 * top right, then a medium card and a small photo tile beneath it. Stacks in a single column on smaller screens.
 */
const travellers: Traveller[] = [
  {
    icon: Heart,
    title: 'Romantic Honeymoons',
    tagline: 'For two',
    text: 'A quiet, unhurried escape among misty hills and rock. Watch the cabin windows glow against the evening sky, swim in the quiet stone-rimmed pool and fall asleep to the sound of the forest.',
    points: ['Timber villas and cabanas among the rock', 'The Sky Perch deck above the treetops', 'Evenings by the fire pit and the lantern-lit pavilion'],
    photo: photos.villaNightPortrait,
    focal: '50% 60%',
    cell: 'lg:col-span-4 lg:row-span-2',
    frame: 'rounded-t-[9rem] rounded-b-[2rem]',
    minH: 'min-h-[38rem] lg:min-h-0',
    shape: 'tall',
    delay: 0,
  },
  {
    icon: House,
    title: 'Family Retreats',
    tagline: 'For the whole family',
    text: 'Space to spread out and time to slow down. Gardens to wander, boulders to scramble over and a stone-rimmed pool to splash in, with the forest reserve a short walk away.',
    points: ['About 2.3 acres to wander', 'Stone-rimmed pool and gardens', 'Parking on site'],
    photo: photos.pavilionWaterfallRock,
    focal: '55% 55%',
    cell: 'lg:col-span-8',
    frame: 'rounded-bl-[1.25rem] rounded-br-[4rem] rounded-tl-[4rem] rounded-tr-[1.25rem]',
    minH: 'min-h-[30rem] lg:min-h-0',
    shape: 'wide',
    delay: 0.12,
  },
  {
    icon: Users,
    title: 'Friends and Group Getaways',
    tagline: 'For friends and groups',
    text: 'Gather in the open-air pavilion, grill by the pool, climb the granite and talk late around the fire.',
    points: ['Open-air restaurant and kitchen', 'Fire pit and open-air pavilion'],
    photo: photos.pavilionRockDusk,
    focal: '40% 50%',
    cell: 'lg:col-span-5',
    frame: 'rounded-bl-[4rem] rounded-br-[1.25rem] rounded-tl-[1.25rem] rounded-tr-[4rem]',
    minH: 'min-h-[30rem] lg:min-h-0',
    shape: 'compact',
    delay: 0.2,
  },
];

const shadow = 'shadow-[0_40px_70px_-45px_rgba(18,52,42,0.8)]';

export default function TravellerTypes() {
  return (
    <section className="relative bg-mist py-28 sm:py-36" id="getaways">
      <WaveDivider edge="top" tone="text-paper" />
      <WaveDivider edge="bottom" tone="text-paper" variant="b" />
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Tailored stays"
          title="Curated experiences for every getaway."
          intro="Whether you are planning a honeymoon, a family break or a weekend with friends, there is a corner of the estate that suits it."
        />

        <div className="mt-16 grid gap-5 lg:auto-rows-[25rem] lg:grid-cols-12 lg:gap-6">
          {travellers.map((t) => (
            <Reveal key={t.title} delay={t.delay} className={t.cell}>
              <article className={`group relative isolate flex h-full ${t.minH} flex-col justify-end overflow-hidden ${t.frame} text-cream ${shadow}`}>
                <Image
                  src={t.photo.src}
                  alt={t.photo.alt}
                  fill
                  sizes={t.shape === 'tall' ? '(min-width: 1024px) 33vw, 100vw' : t.shape === 'wide' ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 42vw, 100vw'}
                  className="-z-10 object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                  style={{ objectPosition: t.focal }}
                />
                <div
                  className={`absolute inset-0 -z-10 ${
                    t.shape === 'wide'
                      ? 'bg-gradient-to-t from-[#06180f]/90 via-[#06180f]/50 to-transparent sm:bg-gradient-to-r sm:from-[#06180f]/92 sm:via-[#06180f]/55 sm:to-transparent'
                      : 'bg-gradient-to-t from-[#06180f] via-[#06180f]/75 to-[#06180f]/5'
                  }`}
                />

                <div className={`p-6 sm:p-8 ${t.shape === 'wide' ? 'sm:max-w-[62%]' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="glass-dark grid h-11 w-11 shrink-0 place-items-center rounded-full text-lantern">
                      <t.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <p className="eyebrow eyebrow-light">{t.tagline}</p>
                  </div>
                  <h3 className="mt-4 font-display text-[1.75rem] font-bold leading-tight text-white sm:text-[2rem]">{t.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-cream/85">{t.text}</p>

                  {t.shape === 'tall' ? (
                    <ul className="mt-5 grid gap-2 text-sm text-cream/90">
                      {t.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {t.points.map((p) => (
                        <li key={p} className="glass-dark rounded-full px-3.5 py-1.5 text-xs font-semibold text-cream">
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}

          {/* small photo tile */}
          <Reveal delay={0.28} className="lg:col-span-3">
            <figure className={`group relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-t-full rounded-b-[2rem] text-cream lg:min-h-0 ${shadow}`}>
              <Image
                src={photos.bambooHearts.src}
                alt={photos.bambooHearts.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="-z-10 object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06180f]/90 via-[#06180f]/20 to-transparent" />
              <figcaption className="p-6">
                <span className="eyebrow eyebrow-light">Every detail</span>
                <p className="mt-2 font-display text-xl font-bold leading-snug text-white">Rooms made ready with care.</p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
