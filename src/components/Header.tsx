'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isBooking = pathname === '/booking';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: isBooking ? '/#story' : '#story', label: 'The Sanctuary' },
    { href: isBooking ? '/#highlights' : '#highlights', label: 'Experience' },
    { href: isBooking ? '/#rooms' : '#rooms', label: 'Suites & Rates' },
    { href: isBooking ? '/#gallery' : '#gallery', label: 'Gallery' },
    { href: isBooking ? '/#location' : '#location', label: 'Map & FAQ' },
  ];

  return (
    <header
      id="top"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || isBooking || menuOpen
          ? 'bg-abyss/90 backdrop-blur-lg py-3 border-b border-white/10 shadow-xl'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <img
            src="/images/logo.jpg"
            alt="Rocky Life Eco Resort Logo"
            className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-full object-cover border-2 border-brand-gold/50 shadow-md"
          />
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-[#f5f3ee] truncate">
              ROCKY LIFE
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-brand-gold truncate">
              Eco Resort • Elpitiya
            </span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#f5f3ee]/75">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="relative py-1 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-brand-gold after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {isBooking ? (
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-brand-gold hover:text-brand-gold"
            >
              &larr; Resort
            </Link>
          ) : (
            <Link
              href="/booking"
              className="btn-shimmer inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-[#d4b05c] px-4 py-2 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-bold text-abyss shadow-lg shadow-brand-gold/20 transition-all hover:-translate-y-0.5"
            >
              Book Stay
            </Link>
          )}

          <button
            type="button"
            aria-label="Toggle Navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-brand-gold hover:text-brand-gold cursor-pointer"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-abyss/98 backdrop-blur-xl px-4 py-4 shadow-2xl">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-[#f5f3ee]/85 transition-colors hover:bg-white/5 hover:text-brand-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
