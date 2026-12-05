import Link from 'next/link';
import { RESORT_INFO } from '@/data/resortData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand" style={{ marginBottom: '16px' }}>
              <img src="/images/logo.jpg" alt="Rocky Life Eco Resort Logo" className="brand-logo" />
              <span className="brand-text">
                <span className="brand-name">ROCKY LIFE</span>
                <span className="brand-sub">Eco Resort</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light-muted)', maxWidth: '300px' }}>
              {RESORT_INFO.tagline}. {RESORT_INFO.address}.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link href="/#story">The Sanctuary</Link></li>
              <li><Link href="/#rooms">Suites &amp; Official Rates</Link></li>
              <li><Link href="/#gallery">Photo Gallery</Link></li>
              <li><Link href="/booking">Check-in &amp; Check-out</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Guest Info</h4>
            <ul>
              <li><Link href="/#location">Google Map &amp; Directions</Link></li>
              <li><Link href="/#faq">Frequently Asked Questions</Link></li>
              <li>Check-in: {RESORT_INFO.checkInWindow}</li>
              <li>Check-out: {RESORT_INFO.checkOutWindow}</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Channels</h4>
            <ul>
              <li><a href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}>{RESORT_INFO.phone}</a></li>
              <li><a href={RESORT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp Concierge</a></li>
              <li><a href={RESORT_INFO.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook Page</a></li>
              <li><a href={RESORT_INFO.bookingUrl} target="_blank" rel="noopener noreferrer">Booking.com Listing</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 Rocky Life Eco Resort, Elpitiya, Sri Lanka.</span>
          <span>Always Open &bull; Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}</span>
        </div>
      </div>
    </footer>
  );
}

