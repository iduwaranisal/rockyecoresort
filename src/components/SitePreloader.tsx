'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function SitePreloader({
  shortName = 'Rocky Life',
  descriptor = 'Eco Resort',
}: {
  shortName?: string;
  descriptor?: string;
}) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const minDelay = reduce ? 150 : 650;
    const timer = setTimeout(() => setVisible(false), minDelay);
    return () => clearTimeout(timer);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading Rocky Life Eco Resort"
          role="status"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.1 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest-deep px-6 text-cream"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,178,74,0.12),transparent_55%)]" />

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-lantern/45 sm:h-24 sm:w-24">
              <Image
                src="/brand/logo-badge.jpg"
                alt={shortName}
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>

            <div className="mt-6 flex flex-col items-center text-center leading-none">
              <span className="font-serif text-2xl font-bold uppercase tracking-[0.2em] text-white sm:text-3xl">
                {shortName}
              </span>
              <span className="mt-2 text-[0.65rem] font-bold uppercase tracking-[0.44em] text-lantern">
                {descriptor}
              </span>
            </div>

            <div className="mt-7 h-[2px] w-40 overflow-hidden rounded-full bg-cream/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-lantern"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
