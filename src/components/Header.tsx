'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Menu, X } from 'lucide-react';
import { site } from '@/config/site';
import type { SiteConfigDoc } from '@/lib/types';

export default function Header({ siteConfig }: { siteConfig?: Partial<SiteConfigDoc> }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const name = siteConfig?.name ?? site.name;
  const shortName = siteConfig?.shortName ?? site.shortName;
  const descriptor = siteConfig?.descriptor ?? site.descriptor;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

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

  const light = scrolled || open;
  const text = light ? 'text-forest-deep' : 'text-white text-shadow-nav';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        open
          ? 'bg-white'
          : scrolled
            ? 'border-b border-forest/10 bg-white shadow-[0_8px_30px_-18px_rgba(18,52,42,0.28)]'
            : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
        <Link href="/" className={`group flex items-center gap-3.5 ${text}`} aria-label={`${name}, home`}>
          <span
            className={`relative block h-11 w-11 shrink-0 overflow-hidden rounded-xl shadow-md transition-all duration-300 group-hover:scale-105 md:h-12 md:w-12 ${
              light ? 'ring-1 ring-forest/20' : 'ring-1 ring-white/45'
            }`}
          >
            <Image src="/brand/logo-badge.jpg" alt="" fill sizes="48px" className="object-cover" priority />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.3rem] font-bold uppercase tracking-[0.14em] sm:text-2xl">{shortName}</span>
            <span className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.42em] opacity-90">{descriptor}</span>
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
          <Link
            href="/booking"
            className={`btn hidden sm:inline-flex ${light ? 'btn-primary' : 'btn-light'}`}
          >
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Book Now
          </Link>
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
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex h-full flex-col justify-between pb-10 pt-6">
              <ul className="flex flex-col">
                {[{ label: 'Home', href: '/' }, ...site.nav, { label: 'Book Stay', href: '/booking' }].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.4 }}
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
              <Link href="/booking" className="btn btn-primary w-full">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Check Availability &amp; Book
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
