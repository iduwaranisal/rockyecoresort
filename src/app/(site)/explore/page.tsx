import type { Metadata } from 'next';
import { ExternalLink, Navigation } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ResortMap from '@/components/ResortMap';
import SectionHeading from '@/components/SectionHeading';
import CtaBand from '@/components/CtaBand';
import { coast, gettingHere, highlights, rainforests, waterPlaces, type Place } from '@/data/explore';
import { photos } from '@/data/images';
import { getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Explore the Area',
  description:
    'A map of the Rocky Life grounds and what lies nearby: Beraliya Forest Reserve at 100 m, Adahelena waterfall in 5 minutes, Sinharaja, Kanneliya, natural pools and the beaches of Hikkaduwa.',
  alternates: { canonical: '/explore' },
};

function PlaceList({ title, kicker, places, note, delay = 0 }: { title: string; kicker: string; places: Place[]; note?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className="card h-full p-7 sm:p-8">
      <span className="eyebrow">{kicker}</span>
      <h3 className="mt-3 font-serif text-3xl font-medium text-forest-deep">{title}</h3>
      <ul className="mt-6 divide-y divide-forest/10">
        {places.map((p) => (
          <li key={p.name} className="flex items-baseline justify-between gap-4 py-3">
            <span>
              <span className="block text-[0.95rem] font-medium text-ink">{p.name}</span>
              {p.note && <span className="block text-xs text-ink/55">{p.note}</span>}
            </span>
            <span className="shrink-0 whitespace-nowrap font-serif text-lg font-semibold text-forest">{p.distance}</span>
          </li>
        ))}
      </ul>
      {note && <p className="mt-5 text-xs leading-relaxed text-ink/55">{note}</p>}
    </Reveal>
  );
}

export default async function ExplorePage() {
  const siteConfig = await getSiteConfig();
  const addr = `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.country}`;
  const mapsHref = `https://www.google.com/maps?q=${siteConfig.geo.lat},${siteConfig.geo.lng}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`;

  return (
    <>
      <PageHero
        eyebrow="Explore"
        title="Rainforest, waterfalls and the sea."
        intro="The resort sits in the green hinterland of Galle District. Wander the grounds on our map, then look further out."
        photo={photos.villaMist}
        focal="45% 50%"
      />

      <section className="py-24 sm:py-28" id="map">
        <div className="container-page">
          <SectionHeading
            eyebrow="Resort map"
            title="The grounds, place by place."
            intro="Select a number to see what it is. The map follows the resort's site plan as a stylised guide, not a survey."
          />
          <div className="mt-12">
            <ResortMap />
          </div>
        </div>
      </section>

      <section className="bg-cream/60 py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading align="center" eyebrow="At a glance" title="Nature starts at the gate." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-forest/15 bg-forest/15 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Around us"
            title="Forests, falls and coast."
            intro="Distances to the forests and the coast are straight-line figures from the owner's project report. Waterfalls, pools and lakes are given as travel times."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <PlaceList kicker="Jungle" title="Rainforests and reserves" places={rainforests} note="Straight-line distances. Allow extra time on the road." />
            <PlaceList delay={0.1} kicker="Water" title="Waterfalls, pools and lakes" places={waterPlaces} note="Approximate travel times. These places have natural bathing." />
            <PlaceList delay={0.2} kicker="Coast" title="Beaches and the south" places={coast} note="Straight-line distances." />
          </div>
        </div>
      </section>

      <section className="bg-forest-deep py-24 text-cream sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              tone="light"
              eyebrow="Getting here"
              title="Easy to reach, easy to leave behind."
              intro={`We are at ${addr}.`}
            />
            <Reveal delay={0.1} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
              </a>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <dl className="divide-y divide-cream/15 rounded-[1.75rem] border border-cream/15 bg-cream/5 px-7 sm:px-10">
              {gettingHere.map((g) => (
                <div key={g.place} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="font-serif text-2xl font-medium">{g.place}</dt>
                  <dd className="text-sm text-cream/75 sm:text-right">{g.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <CtaBand siteConfig={siteConfig} />
    </>
  );
}
