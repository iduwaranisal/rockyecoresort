import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { directionsUrl, fullAddress, site, telLink, whatsappLink } from '@/config/site';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-cream">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <Reveal className="md:col-span-5">
          <Image
            src="/brand/logo-full.jpg"
            alt={site.name}
            width={760}
            height={760}
            sizes="176px"
            className="h-auto w-44 rounded-[1.5rem] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)] ring-1 ring-cream/25"
          />
          <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-cream/90">{site.tagline}.</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">
            A small eco-resort among granite boulders, caves and forest in the hills above Elpitiya.
          </p>
        </Reveal>

        <Reveal as="section" delay={0.1} className="md:col-span-3"><nav aria-label="Footer">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-lantern">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {[{ label: 'Home', href: '/' }, ...site.nav].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/80 transition-colors hover:text-lantern">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav></Reveal>

        <Reveal delay={0.2} className="md:col-span-4">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-lantern">Reach us</h2>
          <ul className="mt-5 space-y-4 text-sm text-cream/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-lantern">
                {fullAddress}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
              <a href={telLink} className="hover:text-lantern">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-lantern">
                {site.email}
              </a>
            </li>
          </ul>
          <a
            href={whatsappLink(`Hello ${site.name}, I would like to ask about a stay.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light mt-6"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Message us on WhatsApp
          </a>
          <p className="mt-6 text-xs text-cream/55">
            <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-lantern hover:underline">
              Facebook
            </a>
            <span aria-hidden="true"> / </span>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-lantern hover:underline">
              Booking.com
            </a>
          </p>
        </Reveal>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
}
