'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site, whatsappLink } from '@/config/site';
import WhatsAppIcon from './WhatsAppIcon';

/** Persistent WhatsApp shortcut. Appears after the visitor scrolls past the first screen. */
export default function FloatingContact() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink(`Hello ${site.name}, I would like to ask about a stay.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 flex h-14 items-center gap-3 rounded-full bg-[#1f7a4d] px-5 text-white shadow-[0_18px_40px_-14px_rgba(18,90,52,0.9)] transition-colors hover:bg-[#17613c] sm:bottom-7 sm:right-7"
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="hidden text-sm font-semibold sm:inline">Chat with us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
