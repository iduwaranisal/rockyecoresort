import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2';
}

export default function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'dark', as: Tag = 'h2' }: SectionHeadingProps) {
  const center = align === 'center';
  const light = tone === 'light';
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <Reveal y={16}>
        <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <Tag
          className={`mt-4 text-balance text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-[3.4rem] ${
            light ? 'text-cream' : 'text-forest-deep'
          }`}
        >
          {title}
        </Tag>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-cream/80' : 'text-ink/75'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
