import type { Metadata } from 'next';
import Image from 'next/image';
import { CalendarDays, MessageCircle, UtensilsCrossed } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import RoomCard from '@/components/RoomCard';
import SectionHeading from '@/components/SectionHeading';
import CtaBand from '@/components/CtaBand';
import { photos } from '@/data/images';
import { rooms } from '@/data/rooms';

export const metadata: Metadata = {
  title: 'Rooms and Stays',
  description:
    'Villa Wooden, Wooden Cabana, Villa Cabana and the two-bedroom Rock Cave at Rocky Life Eco Resort, Elpitiya. Inquire for rates.',
  alternates: { canonical: '/stay' },
};

export default function StayPage() {
  return (
    <>
      <PageHero
        eyebrow="Stay"
        title="Stay among the timber and stone."
        intro="Four places to stay on the grounds: two timber villas, a wooden cabana and the Rock Cave, all among the boulders and trees."
        photo={photos.villaPoolDay}
        focal="50% 60%"
      />

      <section className="py-24 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Choose your stay"
            title="Find the stay that suits you."
            intro="Send us your dates and group size and we will confirm availability and share current rates. Ask us about capacity, meals and what is included."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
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
                { icon: UtensilsCrossed, title: 'Open-air restaurant', text: 'An open restaurant with a well-equipped kitchen, and a rendezvous parlor for recreation, meetings and discussions.' },
                { icon: CalendarDays, title: 'Eco-friendly cabins and lodges', text: 'Built to sit among the boulders, caves and trees rather than against them.' },
                { icon: MessageCircle, title: 'Ask us the details', text: 'Capacity, meals, arrival times and rates are confirmed with you directly, so you always get the current answer.' },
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

      <CtaBand />
    </>
  );
}
