'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  to: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

/** Counts from zero to a value when it scrolls into view. Static for reduced motion; screen readers get the final number. */
export default function CountUp({ to, decimals = 0, duration = 2.2, delay = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration, delay]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{value.toFixed(decimals)}</span>
      <span className="sr-only">{to.toFixed(decimals)}</span>
    </span>
  );
}
