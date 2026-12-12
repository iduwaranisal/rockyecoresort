import type { Metadata } from 'next';
import Image from 'next/image';
import { CalendarDays, Clock, MapPin, MessageCircle, Navigation, UtensilsCrossed } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import RoomCard from '@/components/RoomCard';
import SectionHeading from '@/components/SectionHeading';
import CtaBand from '@/components/CtaBand';
import { photos } from '@/data/images';
import { getRooms, getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Rooms and Stays',
  description:
    'Wooden Villa, Wooden Cabana, Rockside Villa and Rock Cave Retreat at Rocky Life Eco Resort, Elpitiya. Check live availability, room features, and rates.',
  alternates: { canonical: '/stay' },
};

export default async function StayPage() {
  const [rooms, siteConfig] = await Promise.all([getRooms(), getSiteConfig()]);
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`;
  const mapsHref = `https://www.google.com/maps?q=${siteConfig.geo.lat},${siteConfig.geo.lng}`;

  return (
    <>
      <PageHero
        eyebrow="Stay"
        title="Stay among the timber and stone."
        intro="Four distinct ways to stay across the estate: granite cave walls, poolside timber A-frames, and quiet hillside villas surrounded by rainforest."
        photo={photos.villaPoolDay}
        focal="50% 60%"
      />

      <section className="py-24 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Choose your stay"
              title="Nature, architecture, and quiet comfort."
              intro="Browse photos, room features, and guest capacities below. Check live calendar availability or book directly via WhatsApp."
            />
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-forest/15 bg-mist/70 px-5 py-3.5 text-sm text-forest-deep">
              <Clock className="h-4 w-4 text-forest" aria-hidden="true" />
              <span>
                Check-in <strong>{siteConfig.checkInTime}</strong> · Check-out <strong>{siteConfig.checkOutTime}</strong>
              </span>
            </div>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {rooms.map((room, i) => (
              <Reveal key={room.id} delay={(i % 2) * 0.08}>
                <RoomCard room={room} detailed />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream/60 py-24 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="On the estate" title="Built harmoniously with the land." />
            <ul className="mt-10 grid gap-6">
              {[
                {
                  icon: UtensilsCrossed,
                  title: 'Open-air restaurant & Common Lounge',
                  text: 'An open restaurant with a well-equipped kitchen, and a Common Lounge for recreation, gatherings, and relaxed dining.',
                },
                {
                  icon: CalendarDays,
                  title: 'Live non-overlapping calendar',
                  text: 'Our reservation calendar is synced directly with the estate desk so reserved dates are held immediately with zero double-booking.',
                },
                {
                  icon: MessageCircle,
                  title: 'Additional Information',
                  text: 'Custom meal plans, multi-villa group bookings, and special arrival requests are tailored directly with you on WhatsApp or email.',
                },
              ].map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 0.07} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                    <item.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-forest-deep">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/70">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.25} className="mt-8 rounded-2xl border border-forest/15 bg-[#fffdf8] p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="font-serif text-xl font-semibold text-forest-deep">Millagaskanda, Elpitiya</p>
                  <p className="mt-0.5 text-xs text-ink/70">
                    {siteConfig.address.street}, {siteConfig.address.locality}, {siteConfig.address.country}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
                    <a
                      href={directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-forest hover:underline"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Get Directions
                    </a>
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-moss hover:underline"
                    >
                      Open Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <Reveal className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[1.75rem]">
              <Image src={photos.loftBedCurtains.src} alt={photos.loftBedCurtains.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.1} className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image src={photos.bathroom.src} alt={photos.bathroom.alt} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.2} className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Image src={photos.timberRoom.src} alt={photos.timberRoom.alt} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand siteConfig={siteConfig} />
    </>
  );
}
