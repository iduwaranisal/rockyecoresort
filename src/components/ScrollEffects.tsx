'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ArrowUp, CalendarCheck } from 'lucide-react';

export default function ScrollEffects() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [showFloating, setShowFloating] = useState(false);

  // 1. Scroll progress bar + Hero parallax + Floating CTA visibility
  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setShowFloating(scrollTop > 420);

      // Subtle GPU parallax on hero background & content
      const heroBg = document.querySelector<HTMLElement>('.hero-bg img');
      const heroContent = document.querySelector<HTMLElement>('.hero-content');
      if (heroBg && scrollTop < window.innerHeight * 1.2) {
        heroBg.style.transform = `translate3d(0, ${scrollTop * 0.22}px, 0) scale(1.06)`;
      }
      if (heroContent && scrollTop < window.innerHeight) {
        heroContent.style.transform = `translate3d(0, ${scrollTop * 0.1}px, 0)`;
        heroContent.style.opacity = String(Math.max(0, 1 - scrollTop / (window.innerHeight * 0.85)));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  // 2. IntersectionObserver + MutationObserver for [data-reveal] (handles Suspense & route transitions)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.classList.add('is-visible');
        } else {
          observer.observe(el);
        }
      });
    };

    observeAll();

    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <div className={`floating-dock ${showFloating ? 'visible' : ''}`}>
        {pathname !== '/booking' && (
          <Link href="/booking" className="floating-book-btn" title="Book Your Stay">
            <CalendarCheck size={18} />
            <span>Reserve</span>
          </Link>
        )}
        <button
          type="button"
          className="floating-top-btn"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </>
  );
}
