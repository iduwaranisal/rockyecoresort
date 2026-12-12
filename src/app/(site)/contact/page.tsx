import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarDays, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import ContactInquiryForm from '@/components/ContactInquiryForm';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { photos } from '@/data/images';
import { getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Rocky Life Eco Resort in Elpitiya via phone, email, WhatsApp, or directions — or head to our Booking page to reserve dates.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage() {
  const siteConfig = await getSiteConfig();

  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.country}`;
  const mapsHref = `https://www.google.com/maps?q=${siteConfig.geo.lat},${siteConfig.geo.lng}`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${siteConfig.geo.lat},${siteConfig.geo.lng}`;
  const whatsappHref = `https://wa.me/${siteConfig.phoneDigits}?text=${encodeURIComponent(`Hello ${siteConfig.name}, I would like to ask a question.`)}`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with us."
        intro="Ask about directions, dining, transfers, or the surrounding forest. Looking to reserve dates? Visit our dedicated booking page."
        photo={photos.villaSunsetPortrait}
        focal="50% 40%"
      />

      <section className="py-16 sm:py-24" id="contact">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Dedicated Booking CTA Banner + Modern Message Form */}
          <div className="grid gap-8 lg:col-span-7">
            <Reveal className="flex flex-col justify-between gap-6 rounded-3xl bg-forest-deep p-7 text-cream shadow-lg sm:flex-row sm:items-center sm:p-8">
              <div>
                <span className="eyebrow eyebrow-light">Reservations</span>
                <h2 className="mt-2 font-serif text-3xl font-medium text-white">Ready to book your stay?</h2>
                <p className="mt-1.5 text-sm text-cream/80">
                  Check live availability across our villas or reserve the entire resort online.
                </p>
              </div>
              <Link href="/booking" className="btn btn-light shrink-0">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Go to Booking
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={0.08} className="rounded-3xl border border-forest/15 bg-[#fffdf8] p-6 shadow-[0_30px_70px_-50px_rgba(18,52,42,0.6)] sm:p-9">
              <h2 className="font-serif text-4xl font-medium text-forest-deep">Send a message</h2>
              <p className="mt-2 mb-6 text-sm text-ink/65">
                For general questions, transfers, or custom arrangements, reach our team directly.
              </p>
              <ContactInquiryForm
                resortName={siteConfig.name}
                phoneDigits={siteConfig.phoneDigits}
                email={siteConfig.email}
              />
            </Reveal>
          </div>

          {/* Right: Direct Contact Channels + Map Card */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.1}>
              <a
                href={`tel:+${siteConfig.phoneDigits}`}
                className="card flex items-center gap-5 rounded-2xl p-5 sm:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <Phone className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">Phone</span>
                  <span className="text-sm text-ink/70">{siteConfig.phone}</span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.16}>
              <a
                href={`mailto:${siteConfig.email}`}
                className="card flex items-center gap-5 rounded-2xl p-5 sm:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <Mail className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">Email</span>
                  <span className="block break-all text-sm text-ink/70">{siteConfig.email}</span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.22}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center gap-5 rounded-2xl p-5 sm:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1f7a4d] text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">WhatsApp</span>
                  <span className="text-sm text-ink/70">{siteConfig.phone}</span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.28}>
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center gap-5 rounded-2xl p-5 sm:p-6"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <ExternalLink className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">Booking.com</span>
                  <span className="text-sm text-ink/70">View our Booking.com listing</span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.34} className="mt-2 rounded-3xl bg-mist p-6 sm:p-7">
              <h2 className="font-serif text-3xl font-medium text-forest-deep">Find us</h2>
              <p className="mt-3 flex gap-3 text-sm leading-relaxed text-ink/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                {fullAddress}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Directions
                </a>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
                  Google Maps
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
