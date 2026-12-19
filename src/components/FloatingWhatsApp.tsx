'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '@/config/site';
import type { SiteConfigDoc } from '@/lib/types';
import WhatsAppIcon from './WhatsAppIcon';

/** Floating WhatsApp logo button shown once the visitor scrolls slightly down the page. */
export default function FloatingWhatsApp({ siteConfig }: { siteConfig?: Partial<SiteConfigDoc> }) {
  const [visible, setVisible] = useState(false);

  const name = siteConfig?.name ?? site.name;
  const phoneDigits = siteConfig?.phoneDigits ?? site.phoneDigits;
  const href = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(`Hello ${name}, I would like to ask about a stay.`)}`;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message us on WhatsApp"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-[0_14px_32px_-10px_rgba(18,90,52,0.85)] ring-2 ring-white/80 transition-transform duration-300 hover:scale-105 hover:bg-[#17613c] sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
