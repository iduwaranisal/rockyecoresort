'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isBooking = pathname === '/booking';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled || isBooking ? 'scrolled' : ''}`} id="top">
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <img src="/images/logo.jpg" alt="Rocky Life Eco Resort Logo" className="brand-logo" />
          <span className="brand-text">
            <span className="brand-name">ROCKY LIFE</span>
            <span className="brand-sub">Eco Resort • Elpitiya</span>
          </span>
        </Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li>
            <Link href={isBooking ? '/#story' : '#story'} onClick={() => setMenuOpen(false)}>
              The Sanctuary
            </Link>
          </li>
          <li>
            <Link href={isBooking ? '/#highlights' : '#highlights'} onClick={() => setMenuOpen(false)}>
              Experience
            </Link>
          </li>
          <li>
            <Link href={isBooking ? '/#rooms' : '#rooms'} onClick={() => setMenuOpen(false)}>
              Suites &amp; Rates
            </Link>
          </li>
          <li>
            <Link href={isBooking ? '/#gallery' : '#gallery'} onClick={() => setMenuOpen(false)}>
              Gallery
            </Link>
          </li>
          <li>
            <Link href={isBooking ? '/#location' : '#location'} onClick={() => setMenuOpen(false)}>
              Map &amp; FAQ
            </Link>
          </li>
        </ul>

        <div className="nav-actions">
          {isBooking ? (
            <Link href="/" className="btn btn-outline" style={{ padding: '10px 20px' }}>
              &larr; Back to Resort
            </Link>
          ) : (
            <Link href="/booking" className="btn btn-primary">
              Book Your Stay
            </Link>
          )}
          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle Navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

