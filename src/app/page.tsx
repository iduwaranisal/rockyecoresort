import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mountain, Trees, Waves } from 'lucide-react';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import RoomCard from '@/components/RoomCard';
import ResortMap from '@/components/ResortMap';
import ExperienceIcon from '@/components/ExperienceIcon';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import TravellerTypes from '@/components/TravellerTypes';
import WhyStay from '@/components/WhyStay';
import FacilityShowcase from '@/components/FacilityShowcase';
import { experiences } from '@/data/experiences';
import { highlights } from '@/data/explore';
import { photos, type Photo } from '@/data/images';
import WaveDivider from '@/components/WaveDivider';
import { rooms } from '@/data/rooms';
import { site } from '@/config/site';

const pillars = [
  { icon: Mountain, title: 'Stone', text: 'Granite boulders and ancient caves shape the land and every view of it.' },
  { icon: Trees, title: 'Jungle', text: 'Forest trees shelter birds and wildlife, and the Beraliya reserve starts 100 metres away.' },
  { icon: Waves, title: 'Water', text: 'A stone pool, streams and waterfalls close by, from a short walk to a day trip.' },
];

/** Eight photographs, each in its own frame. On phones they pack into a two-column masonry. */
const galleryStrip: { p: Photo; cls: string; focal?: string }[] = [
  { p: photos.villaPoolDay, cls: 'col-span-2 row-span-2 rounded-bl-xl rounded-br-[3.5rem] rounded-tl-[3.5rem] rounded-tr-xl md:col-span-2 md:row-span-2' },
  { p: photos.villaNightPortrait, cls: 'row-span-3 rounded-b-2xl rounded-t-full md:row-span-2', focal: '50% 55%' },
  { p: photos.loftBedSwan, cls: 'row-span-2 rounded-3xl md:row-span-1' },
  { p: photos.pavilionRockDusk, cls: 'row-span-2 rounded-bl-[2.5rem] rounded-br-lg rounded-tl-lg rounded-tr-[2.5rem] md:row-span-1', focal: '50% 60%' },
  { p: photos.pavilionOnRockPortrait, cls: 'row-span-3 rounded-b-full rounded-t-2xl md:row-span-2' },
  { p: photos.stoneRoom, cls: 'row-span-2 rounded-full md:col-span-2 md:row-span-1' },
  { p: photos.villaNightBench, cls: 'row-span-2 rounded-3xl rounded-tl-[3rem] md:row-span-2' },
  { p: photos.rockPool, cls: 'row-span-2 rounded-bl-lg rounded-br-[2.5rem] rounded-tl-[2.5rem] rounded-tr-lg md:col-span-2 md:row-span-1' },
];

const expFrames = [
  { frame: 'rounded-b-[1.75rem] rounded-t-[10rem]', pad: 'p-7', offset: '' },
  { frame: 'rounded-bl-[1.25rem] rounded-br-[4rem] rounded-tl-[4rem] rounded-tr-[1.25rem]', pad: 'p-7', offset: 'md:mt-14' },
  { frame: 'rounded-[4rem]', pad: 'px-10 pb-9 pt-7', offset: 'md:mt-6' },
];

const homeExperiences = experiences.filter((e) => ['pool-and-waterfall', 'sky-perch', 'evenings'].includes(e.id));
const otherExperiences = experiences.filter((e) => ['forest', 'artisan-tea', 'spice-garden', 'stillness'].includes(e.id));

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* welcome */}
      <section id="welcome" className="relative overflow-hidden py-24 sm:py-32">
        <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Welcome"
              title="A quiet place built into the rock."
              intro={`${site.name} sits on a hillside of granite in Millagaskanda, six kilometres from Elpitiya town and a world away from it. Boulders, caves and a small lake share the land with forest trees, birdsong and the sound of water.`}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75">
                Timber villas, a stone-rimmed pool and an open-air pavilion have been built to sit lightly among the stones. Stay a night, or stay a week; the pace here is yours.
              </p>
              <Link href="/stay" className="btn btn-primary mt-9">
                Explore our stays
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <ul className="mt-14 grid gap-6 sm:grid-cols-3">
              {pillars.map((p, i) => (
                <Reveal as="li" key={p.title} delay={0.1 + i * 0.1}>
                  <p.icon className="h-7 w-7 text-olive" strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-forest-deep">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="relative lg:col-span-6" x={30} y={0} scale={0.96}>
            <div className="absolute -right-3 top-6 hidden h-full w-full rounded-b-[2rem] rounded-t-[14rem] border border-olive/45 sm:block" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[14rem] shadow-[0_40px_80px_-40px_rgba(18,52,42,0.7)]">
              <Image
                src={photos.pavilionOnRockPortrait.src}
                alt={photos.pavilionOnRockPortrait.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="glass absolute -bottom-8 -left-2 hidden w-56 overflow-hidden rounded-bl-xl rounded-br-xl rounded-tl-[2.25rem] rounded-tr-xl p-2 shadow-xl sm:block lg:-left-10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src={photos.rockPool.src} alt={photos.rockPool.alt} fill sizes="224px" className="object-cover" />
              </div>
              <p className="px-2 pb-1 pt-3 font-serif text-lg leading-tight text-forest-deep">The stone pool, below the granite.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <TravellerTypes />

      {/* stay */}
      <section className="py-24 sm:py-32">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Stay" title="Timber, stone and a long view." intro="Timber villas, a wooden cabana and the Rock Cave, set among the boulders, the pool and the trees." />
            <Reveal>
              <Link href="/stay" className="btn btn-ghost">
                All rooms and stays
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {rooms.map((room, i) => (
              <Reveal key={room.id} delay={i * 0.1}>
                <RoomCard room={room} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FacilityShowcase />

      {/* experiences */}
      <section className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Experiences"
            title="Slow days, easy to fill."
            intro="Swim, climb, walk into the forest or do very little. The estate has room for all of it."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {homeExperiences.map((e, i) => (
              <Reveal key={e.id} delay={i * 0.1} className={expFrames[i].offset}>
                <article className={`group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden ${expFrames[i].frame} text-cream`}>
                  {e.photo && (
                    <Image
                      src={e.photo.src}
                      alt={e.photo.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="-z-10 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent" />
                  <div className={expFrames[i].pad}>
                    <span className="eyebrow eyebrow-light">{e.kicker}</span>
                    <h3 className="mt-3 font-serif text-3xl font-medium leading-tight">{e.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherExperiences.map((e, i) => (
              <Reveal as="li" key={e.id} delay={i * 0.08}>
                <div className={`card h-full p-7 ${i % 2 === 0 ? 'rounded-bl-[1rem] rounded-br-[2.5rem] rounded-tl-[2.5rem] rounded-tr-[1rem]' : 'rounded-bl-[2.5rem] rounded-br-[1rem] rounded-tl-[1rem] rounded-tr-[2.5rem]'}`}>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-forest/10 text-forest">
                    <ExperienceIcon name={e.icon} />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-forest-deep">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-12 text-center">
            <Link href="/experiences" className="btn btn-ghost">
              All experiences
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <WhyStay />

      {/* map */}
      <section className="relative bg-mist py-28 sm:py-36" id="map">
      <WaveDivider edge="bottom" tone="text-paper" />
        <div className="container-page">
          <SectionHeading
            eyebrow="The grounds"
            title="Find your way around."
            intro="Tap a number to see what is where, from the stone pool and timber villas to the tea factory and the spice garden."
          />
          <div className="mt-12">
            <ResortMap />
          </div>
        </div>
      </section>

      {/* setting */}
      <section className="py-24 sm:py-32">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="The setting"
            title="Surrounded by rainforest, streams and falls."
            intro="Forest reserves, natural pools and waterfalls lie close to the gate, with the Indian Ocean 12 km away and the beaches of Hikkaduwa, Kosgoda and Bentota along it."
          />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-bl-[1.5rem] rounded-br-[4.5rem] rounded-tl-[4.5rem] rounded-tr-[1.5rem] border border-forest/15 bg-forest/15 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h.label} delay={i * 0.08} className="bg-paper p-8 text-center">
                <p className="font-serif text-6xl font-medium leading-none text-forest">
                  {h.value}
                  <span className="ml-1 text-2xl text-moss">{h.unit}</span>
                </p>
                <p className="mx-auto mt-4 max-w-[14rem] text-sm leading-relaxed text-ink/70">{h.label}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10 text-center">
            <Link href="/explore" className="btn btn-ghost">
              Explore the area
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* gallery strip */}
      <section className="pb-24 sm:pb-32">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Gallery" title="A look around." />
            <Reveal>
              <Link href="/gallery" className="btn btn-ghost">
                Open the gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-flow-dense auto-rows-[7.5rem] grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[12rem] md:grid-cols-4">
            {galleryStrip.map(({ p, cls, focal }, i) => (
              <Reveal key={p.src} delay={(i % 4) * 0.07} className={`relative overflow-hidden ${cls}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out hover:scale-105"
                  style={{ objectPosition: focal ?? '50% 50%' }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* tea heritage */}
      <section className="relative bg-forest text-cream">
        <WaveDivider edge="top" tone="text-paper" />
        <WaveDivider edge="bottom" tone="text-paper" variant="b" />
        <div className="container-page grid items-center gap-10 py-28 md:grid-cols-12 md:py-32">
          <Reveal className="md:col-span-3">
            <Image
              src="/brand/logo-badge.jpg"
              alt=""
              width={200}
              height={200}
              className="mx-auto h-40 w-40 rounded-bl-[1.25rem] rounded-br-[3rem] rounded-tl-[3rem] rounded-tr-[1.25rem] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)] ring-1 ring-cream/25 md:h-48 md:w-48"
            />
          </Reveal>
          <Reveal className="md:col-span-9" delay={0.1}>
            <span className="eyebrow eyebrow-light">Tea heritage</span>
            <h2 className="mt-4 max-w-2xl text-balance font-serif text-4xl font-medium leading-[1.08] sm:text-5xl">
              Craftsmanship and conservation, in every cup.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/80">
              Our founder, a veteran tea maker, produces 100 percent natural, handmade Artisan Tea within the preserve, combining craftsmanship with care for the land around it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* faq */}
      <section className="py-24 sm:py-32">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Good to know" title="Questions, answered." />
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
