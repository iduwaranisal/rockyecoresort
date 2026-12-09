'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { site, whatsappLink } from '@/config/site';
import WhatsAppIcon from './WhatsAppIcon';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The bar stays fully transparent over the hero and turns solid once the hero has scrolled behind it.
  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('main > section');
      const past = hero ? hero.getBoundingClientRect().bottom <= 96 : window.scrollY > 40;
      setScrolled(past);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // close the mobile menu when navigating, and lock page scroll while it is open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const light = scrolled || open; // light bar with dark text
  const text = light ? 'text-forest-deep' : 'text-white text-shadow-nav';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        open
          ? 'bg-paper'
          : scrolled
            ? 'bg-paper/95 shadow-[0_12px_40px_-28px_rgba(18,52,42,0.8)] backdrop-blur-xl'
            : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
        <Link href="/" className={`group flex items-center gap-3.5 ${text}`} aria-label={`${site.name}, home`}>
          <span
            className={`relative block h-12 w-12 shrink-0 overflow-hidden rounded-[0.9rem] shadow-md transition-all duration-500 group-hover:scale-105 md:h-[3.25rem] md:w-[3.25rem] ${
              light ? 'ring-1 ring-forest/25' : 'ring-1 ring-white/45'
            }`}
          >
            <Image src="/brand/logo-badge.jpg" alt="" fill sizes="52px" className="object-cover" priority />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.35rem] font-bold uppercase tracking-[0.14em] sm:text-2xl">{site.shortName}</span>
            <span className="mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.42em] opacity-90">{site.descriptor}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.92rem] font-semibold tracking-wide transition-colors ${text} ${
                  light ? 'hover:bg-forest/8' : 'hover:bg-white/12'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full ${light ? 'bg-forest' : 'bg-lantern'}`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink(`Hello ${site.name}, I would like to ask about a stay.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn hidden sm:inline-flex ${light ? 'btn-whatsapp' : 'btn-light'}`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enquire
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid h-11 w-11 place-items-center rounded-full border-2 transition-colors lg:hidden ${
              light ? 'border-forest/30 text-forest-deep' : 'border-white/55 text-white'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100svh - 4.5rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex h-full flex-col justify-between pb-10 pt-6">
              <ul className="flex flex-col">
                {[{ label: 'Home', href: '/' }, ...site.nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.5 }}
                    className="border-b border-forest/10"
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className="flex items-center justify-between py-4 font-serif text-3xl font-semibold text-forest-deep"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <a
                href={whatsappLink(`Hello ${site.name}, I would like to ask about a stay.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
