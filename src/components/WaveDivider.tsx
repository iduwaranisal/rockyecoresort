interface WaveDividerProps {
  /** Which edge of the parent section the curve sits on. The parent must be `relative` and clip overflow. */
  edge: 'top' | 'bottom';
  /** Text colour class of the neighbouring section, for example `text-paper`. The wave is filled with it. */
  tone: string;
  /** Two gentle variants so repeated dividers do not look stamped. */
  variant?: 'a' | 'b';
}

/** Soft organic curve that carries one section's colour into the next, instead of a straight cut. */
export default function WaveDivider({ edge, tone, variant = 'a' }: WaveDividerProps) {
  const d =
    variant === 'a'
      ? 'M0 64 C180 112 360 112 600 70 C840 28 1020 8 1200 40 C1300 58 1380 74 1440 64 L1440 120 L0 120 Z'
      : 'M0 40 C150 8 330 14 540 58 C760 104 980 118 1200 72 C1310 50 1390 36 1440 44 L1440 120 L0 120 Z';

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 z-[1] block h-10 w-full fill-current sm:h-16 lg:h-24 ${tone} ${
        edge === 'top' ? '-top-px -scale-y-100' : '-bottom-px'
      }`}
    >
      <path d={d} />
    </svg>
  );
}
