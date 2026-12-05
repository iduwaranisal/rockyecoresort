import Link from 'next/link';
import { RESORT_INFO } from '@/data/resortData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#071319] pt-14 pb-8 sm:pt-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] mb-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <img
                src="/images/logo.jpg"
                alt="Rocky Life Eco Resort Logo"
                className="h-11 w-11 rounded-full object-cover border-2 border-brand-gold/50"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-xl font-bold tracking-wider text-white">ROCKY LIFE</span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-brand-gold">Eco Resort</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#f5f3ee]/70">
              {RESORT_INFO.tagline}. {RESORT_INFO.address}.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xl font-semibold text-brand-gold mb-4">Explore</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-[#f5f3ee]/70">
              <li><Link href="/#story" className="hover:text-brand-gold transition-colors">The Sanctuary</Link></li>
              <li><Link href="/#rooms" className="hover:text-brand-gold transition-colors">Suites &amp; Official Rates</Link></li>
              <li><Link href="/#gallery" className="hover:text-brand-gold transition-colors">Photo Gallery</Link></li>
              <li><Link href="/booking" className="hover:text-brand-gold transition-colors">Check-in &amp; Check-out</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-semibold text-brand-gold mb-4">Guest Info</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-[#f5f3ee]/70">
              <li><Link href="/#location" className="hover:text-brand-gold transition-colors">Google Map &amp; Directions</Link></li>
              <li><Link href="/#faq" className="hover:text-brand-gold transition-colors">Frequently Asked Questions</Link></li>
              <li>Check-in: {RESORT_INFO.checkInWindow}</li>
              <li>Check-out: {RESORT_INFO.checkOutWindow}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-semibold text-brand-gold mb-4">Direct Channels</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-[#f5f3ee]/70">
              <li><a href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-brand-gold transition-colors">{RESORT_INFO.phone}</a></li>
              <li><a href={RESORT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">WhatsApp Concierge</a></li>
              <li><a href={RESORT_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">Facebook Page</a></li>
              <li><a href={RESORT_INFO.bookingUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">Booking.com Listing</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:text-sm text-[#f5f3ee]/60">
          <span>&copy; 2026 Rocky Life Eco Resort, Elpitiya, Sri Lanka.</span>
          <span>Always Open &bull; Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}</span>
        </div>
      </div>
    </footer>
  );
}
