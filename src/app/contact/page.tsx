import type { Metadata } from 'next';
import { ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import EnquiryForm from '@/components/EnquiryForm';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { directionsUrl, fullAddress, mapsUrl, site, telLink, whatsappLink } from '@/config/site';
import { photos } from '@/data/images';

export const metadata: Metadata = {
  title: 'Contact and Enquiries',
  description:
    'Enquire about a stay at Rocky Life Eco Resort, Elpitiya. Message us on WhatsApp, send an email or book through Booking.com.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ stay?: string | string[] }> }) {
  const params = await searchParams;
  const stay = Array.isArray(params.stay) ? params.stay[0] : params.stay;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Plan your stay with us."
        intro="Tell us when you would like to come and how many of you there will be. We will confirm availability and help with the rest."
        photo={photos.villaSunsetPortrait}
        focal="50% 40%"
      />

      <section className="py-20 sm:py-28" id="enquire">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-forest/15 bg-[#fffdf8] p-6 shadow-[0_30px_70px_-50px_rgba(18,52,42,0.6)] sm:p-10">
              <h2 className="font-serif text-4xl font-medium text-forest-deep">Send an enquiry</h2>
              <p className="mt-2 mb-8 text-sm text-ink/65">Fill in what you know. Everything except your name is optional.</p>
              <EnquiryForm initialStay={stay} />
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <div className="grid gap-4">
              <Reveal delay={0.1}><a
                href={whatsappLink(`Hello ${site.name}, I would like to ask about a stay.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex items-center gap-5 p-6"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#1f7a4d] text-white">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">WhatsApp</span>
                  <span className="text-sm text-ink/70">{site.phone}</span>
                </span>
              </a></Reveal>
              <Reveal delay={0.18}><a href={telLink} className="card flex items-center gap-5 p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <Phone className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">Call</span>
                  <span className="text-sm text-ink/70">{site.phone}</span>
                </span>
              </a></Reveal>
              <Reveal delay={0.26}><a href={`mailto:${site.email}`} className="card flex items-center gap-5 p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <Mail className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">Email</span>
                  <span className="block break-all text-sm text-ink/70">{site.email}</span>
                </span>
              </a></Reveal>
              <Reveal delay={0.34}><a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-5 p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <ExternalLink className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-serif text-2xl font-semibold text-forest-deep">Booking.com</span>
                  <span className="text-sm text-ink/70">Book through our listing</span>
                </span>
              </a></Reveal>
            </div>

            <Reveal delay={0.4} className="mt-8 rounded-[1.75rem] bg-forest-deep p-7 text-cream sm:p-8">
              <h2 className="font-serif text-3xl font-medium">Find us</h2>
              <p className="mt-4 flex gap-3 text-sm leading-relaxed text-cream/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lantern" aria-hidden="true" />
                {fullAddress}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Directions
                </a>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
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
