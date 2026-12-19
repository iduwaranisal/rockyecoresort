import Link from 'next/link';
import { CalendarDays, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/config/site';
import type { SiteConfigDoc } from '@/lib/types';
import Reveal from './Reveal';

export default function Footer({ siteConfig }: { siteConfig?: Partial<SiteConfigDoc> }) {
  const name = siteConfig?.name ?? site.name;
  const shortName = siteConfig?.shortName ?? site.shortName;
  const descriptor = siteConfig?.descriptor ?? site.descriptor;
  const tagline = siteConfig?.tagline ?? site.tagline;
  const phone = siteConfig?.phone ?? site.phone;
  const phoneDigits = siteConfig?.phoneDigits ?? site.phoneDigits;
  const email = siteConfig?.email ?? site.email;
  const address = siteConfig?.address ?? site.address;
  const geo = siteConfig?.geo ?? site.geo;
  const facebookUrl = siteConfig?.facebookUrl ?? site.facebookUrl;
  const bookingUrl = siteConfig?.bookingUrl ?? site.bookingUrl;

  const fullAddr = `${address.street}, ${address.locality}, ${address.country}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lng}`;

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-cream">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <Reveal className="md:col-span-5">
          <div className="flex flex-col leading-none">
            <span className="font-serif text-3xl font-bold uppercase tracking-[0.14em] text-cream">{shortName}</span>
            <span className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.42em] text-lantern">{descriptor}</span>
          </div>
          <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-cream/90">{tagline}.</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">
            A small eco-resort among granite boulders, caves and forest in the hills above Elpitiya.
          </p>
        </Reveal>

        <Reveal as="section" delay={0.1} className="md:col-span-3">
          <nav aria-label="Footer">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-lantern">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {[{ label: 'Home', href: '/' }, ...site.nav, { label: 'Book Stay', href: '/booking' }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream/80 transition-colors hover:text-lantern">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-4">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-lantern">Reach us</h2>
          <ul className="mt-5 space-y-4 text-sm text-cream/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="hover:text-lantern">
                {fullAddr}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
              <a href={`tel:+${phoneDigits}`} className="hover:text-lantern">
                {phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
              <a href={`mailto:${email}`} className="break-all hover:text-lantern">
                {email}
              </a>
            </li>
          </ul>
          <Link href="/booking" className="btn btn-light mt-6">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Book Your Stay
          </Link>
          <p className="mt-6 text-xs text-cream/55">
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-lantern hover:underline">
              Facebook
            </a>
            <span aria-hidden="true"> / </span>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-lantern hover:underline">
              Booking.com
            </a>
          </p>
        </Reveal>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <Link href="/admin" className="inline-flex items-center gap-1.5 text-cream/55 transition-colors hover:text-lantern">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Staff sign in
          </Link>
        </div>
      </div>
    </footer>
  );
}
