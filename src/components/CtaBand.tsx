import Image from 'next/image';
import { Mail } from 'lucide-react';
import { site, whatsappLink } from '@/config/site';
import { photos } from '@/data/images';
import Reveal from './Reveal';
import WaveDivider from './WaveDivider';
import WhatsAppIcon from './WhatsAppIcon';

export default function CtaBand() {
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
            Send a message with your dates and group size and our team will confirm availability and help you plan your days in the hills.
          </p></Reveal>
          <Reveal delay={0.26}><div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappLink(`Hello ${site.name}, I would like to ask about a stay.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-ghost-light">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email us
            </a>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              Book on Booking.com
            </a>
          </div></Reveal>
        </div>
      </div>
    </section>
  );
}
