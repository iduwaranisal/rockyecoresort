import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ExperienceIcon from '@/components/ExperienceIcon';
import CtaBand from '@/components/CtaBand';
import SmartImage from '@/components/SmartImage';
import { photos } from '@/data/images';
import { getExperiences, getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Experiences',
  description:
    'Swim in the stone-rimmed pool, climb the Sky Perch, walk toward Beraliya Forest Reserve, learn about handmade Artisan Tea and spend evenings by the fire at Rocky Life Eco Resort.',
  alternates: { canonical: '/experiences' },
};

export default async function ExperiencesPage() {
  const [experiences, siteConfig] = await Promise.all([getExperiences(), getSiteConfig()]);
  const featured = experiences.filter((e) => e.photo);
  const others = experiences.filter((e) => !e.photo);

  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Slow days, easy to fill."
        intro="Water to swim in, rock to climb, forest to walk and long evenings to enjoy. Do as much or as little as you like."
        photo={photos.pavilionWaterfallRock}
        focal="58% 55%"
      />

      {/* featured, alternating */}
      <section className="py-24 sm:py-28">
        <div className="container-page flex flex-col gap-24 sm:gap-32">
          {featured.map((e, i) => (
            <article key={e.id} id={e.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
              <Reveal className={`relative lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`} x={i % 2 ? 30 : -30} y={0}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(18,52,42,0.7)]">
                  <SmartImage
                    src={e.photo!.src}
                    alt={e.photo!.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal className="lg:col-span-5" delay={0.1}>
                <span className="eyebrow">{e.kicker}</span>
                <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.05] text-forest-deep sm:text-5xl">
                  {e.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">{e.text}</p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* grid of the rest */}
      <section className="bg-cream/60 py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="And more"
            title="Forest, garden, tea and stillness."
            intro="Quieter pleasures, close to the gate."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((e, i) => (
              <Reveal as="li" key={e.id} delay={(i % 3) * 0.08}>
                <div id={e.id} className="card h-full p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-forest/10 text-forest">
                    <ExperienceIcon name={e.icon} className="h-6 w-6" />
                  </span>
                  <span className="eyebrow mt-6">{e.kicker}</span>
                  <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-forest-deep">{e.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* dining and gathering */}
      <section className="relative isolate overflow-hidden bg-forest-deep text-cream" id="dining">
        <div className="container-page grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <SectionHeading
              tone="light"
              eyebrow="Eat and gather"
              title="An open-air table among the rocks."
              intro="The estate has an open restaurant with a well-equipped kitchen, and a Common Lounge for recreational activities and for meetings and discussions. Ask the team what is being served and when."
            />
            <Reveal delay={0.2} className="mt-8">
              <ul className="grid gap-3 text-sm text-cream/85">
                {['Open restaurant, point 9 on the site plan', 'Well-equipped kitchen', 'Common Lounge for recreation, meetings and discussions'].map((t) => (
                  <li key={t} className="border-l-2 border-lantern/60 pl-4">{t}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-cream/15">
              <Image src={photos.pavilionLounge.src} alt={photos.pavilionLounge.alt} fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand siteConfig={siteConfig} />
    </>
  );
}
