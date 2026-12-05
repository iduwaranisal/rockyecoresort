'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/resortData';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="faq-wrapper" id="faq" data-reveal="up">
      <div className="section-header-center" style={{ marginBottom: '36px' }}>
        <span className="eyebrow eyebrow--dark">Frequently Asked Questions</span>
        <h2 className="display-title">Everything You Need to Know</h2>
      </div>

      <div className="faq-list">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="faq-q"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <span>{item.q}</span>
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-a-wrap">
                <div className="faq-a-inner">
                  <div className="faq-a">{item.a}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

