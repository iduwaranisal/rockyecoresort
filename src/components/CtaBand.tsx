import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Mail } from 'lucide-react';
import { site } from '@/config/site';
import { photos } from '@/data/images';
import type { SiteConfigDoc } from '@/lib/types';
import Reveal from './Reveal';
import WaveDivider from './WaveDivider';

export default function CtaBand({ siteConfig }: { siteConfig?: Partial<SiteConfigDoc> }) {
  const bookingUrl = siteConfig?.bookingUrl ?? site.bookingUrl;

  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-cream">
      <WaveDivider edge="top" tone="text-paper" variant="b" />
      <Image
        src={photos.pavilionNight.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/75 to-forest-deep/20" />
      <div className="container-page py-24 sm:py-36">
        <div className="max-w-2xl">
          <Reveal y={16}><span className="eyebrow eyebrow-light">Plan your stay</span></Reveal>
          <Reveal delay={0.08}><h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.05] sm:text-6xl">
            Tell us your dates. We will take care of the rest.
          </h2></Reveal>
          <Reveal delay={0.16}><p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">
            Select your villa, multiple stays, or the entire resort on our live availability calendar.
          </p></Reveal>
          <Reveal delay={0.26}><div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/booking" className="btn btn-light">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Book Your Stay
            </Link>
            <Link href="/contact" className="btn btn-ghost-light">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Us
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              Book on Booking.com
            </a>
          </div></Reveal>
        </div>
      </div>
    </section>
  );
}
