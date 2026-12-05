'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/resortData';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl" id="faq" data-reveal="up">
      <div className="text-center mb-8 sm:mb-10">
        <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-moss before:h-0.5 before:w-8 sm:before:w-10 before:bg-brand-moss">
          Frequently Asked Questions
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#162620] mt-3 leading-tight">
          Everything You Need to Know
        </h2>
      </div>

      <div className="flex flex-col gap-3 sm:gap-3.5">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className={`faq-item rounded-2xl border border-brand-forest/15 bg-white transition-shadow ${
                isOpen ? 'open shadow-lg shadow-brand-forest/5' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left text-sm sm:text-base font-semibold text-brand-forest cursor-pointer"
              >
                <span>{item.q}</span>
                <span
                  className={`text-xl text-brand-moss transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
              <div className="faq-a-wrap">
                <div className="faq-a-inner">
                  <div className="px-5 pb-4 sm:px-6 sm:pb-5 text-sm leading-relaxed text-[#4c5d56]">
                    {item.a}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
