import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Leaf, Mountain, Trees, UtensilsCrossed, type LucideIcon } from 'lucide-react';
import { photos } from '@/data/images';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import WaveDivider from './WaveDivider';

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: UtensilsCrossed,
    title: 'Dining in the open air',
    text: 'An open-air restaurant with a well-equipped kitchen, set among the rocks with the forest beyond.',
  },
  {
    icon: Trees,
    title: 'Rainforest at the gate',
    text: 'Beraliya Forest Reserve begins 100 metres away, with natural pools and waterfalls only minutes beyond.',
  },
  {
    icon: Mountain,
    title: 'Built with the land',
    text: 'Eco-friendly cabins and lodges, built harmoniously among the boulders and trees.',
  },
  {
    icon: Leaf,
    title: 'Quiet by design',
    text: 'A small plot of about 2.3 acres with room to breathe. The forest stays loud and everything else stays calm.',
  },
];

export default function WhyStay() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep py-28 text-cream sm:py-40" id="why">
      <WaveDivider edge="top" tone="text-paper" variant="b" />
      <WaveDivider edge="bottom" tone="text-mist" />
      <Image
        src={photos.pavilionAboveRock.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-[0.18]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-deep via-forest-deep/70 to-forest-deep" />

      <div className="container-page">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              tone="light"
              eyebrow="Why stay with us"
              title="Dine in the open air. Wake in the forest."
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-lg leading-relaxed text-cream/80">
              Good food, real quiet and nature that starts at the gate: the simple things that make a few days here feel like a proper escape.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="relative lg:col-span-5" x={-24} y={0}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] border border-cream/15 lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src={photos.pavilionLounge.src}
                alt={photos.pavilionLounge.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
              <p className="glass-dark absolute bottom-5 left-5 right-5 rounded-2xl px-5 py-4 font-display text-xl font-semibold leading-snug text-white">
                The open-air pavilion lounge, with a view of the forest.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="grid gap-5 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal as="li" key={r.title} delay={0.08 + i * 0.09}>
                  <div className={`glass-dark h-full p-7 ${i % 2 === 0 ? 'rounded-bl-[1rem] rounded-br-[2.75rem] rounded-tl-[2.75rem] rounded-tr-[1rem]' : 'rounded-bl-[2.75rem] rounded-br-[1rem] rounded-tl-[1rem] rounded-tr-[2.75rem]'} transition-colors duration-500 hover:bg-cream/10`}>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-lantern/15 text-lantern">
                      <r.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-white">{r.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-cream/75">{r.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.2} className="mt-8 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-full border border-cream/15">
                <Image src={photos.poolGrill.src} alt={photos.poolGrill.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-bl-[2.5rem] rounded-br-[0.75rem] rounded-tl-[0.75rem] rounded-tr-[2.5rem] border border-cream/15">
                <Image src={photos.stoneBenches.src} alt={photos.stoneBenches.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
              </div>
            </Reveal>

            <Reveal delay={0.25} className="mt-8">
              <Link href="/experiences#dining" className="btn btn-light">
                More about dining
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
