import { Plus } from 'lucide-react';
import type { FaqConfig } from '@/lib/types';
import Reveal from './Reveal';

const defaultFaqs: FaqConfig[] = [
  {
    id: 'location',
    q: 'Where is Rocky Life Eco Resort?',
    a: 'In Millagaskanda, at the 4th mile post on Pituwala Road, Elpitiya, in the Galle District of Sri Lanka. Elpitiya town is 6 km away, Colombo about 80 km, and the land sits roughly 36 metres above sea level.',
    active: true,
  },
  {
    id: 'nearby',
    q: 'What is there to see and do nearby?',
    a: 'Beraliya Forest Reserve begins about 100 metres away. Within minutes to an hour are natural pools, streams and waterfalls such as Adahelena, which is five minutes away. Sinharaja Rainforest, a UNESCO World Heritage Site, is about 35 km away in a straight line, and Kanneliya about 21 km.',
    active: true,
  },
  {
    id: 'pool',
    q: 'Is there a swimming pool?',
    a: 'Yes. A stone-rimmed pool sits below the granite boulders, marked as number 11 on our site plan. The Adahelena waterfall and its natural swimming pool are five minutes away.',
    active: true,
  },
  {
    id: 'beaches',
    q: 'Which beaches are close?',
    a: 'Hikkaduwa Beach is about 12 km away, Kosgoda 16 km and Bentota 25 km, all as the crow flies. Galle Dutch Fort is about 25 km away, also in a straight line.',
    active: true,
  },
  {
    id: 'sky-perch',
    q: 'What is the Sky Perch?',
    a: 'An open deck on top of a granite boulder, reached by a steel staircase, with long views over the treetops. Ask us how to arrange a visit during your stay.',
    active: true,
  },
  {
    id: 'artisan-tea',
    q: 'What is Artisan Tea?',
    a: 'Handmade tea produced by our founder, a veteran tea maker, within the preserve. The estate plan includes a handmade tea factory.',
    active: true,
  },
  {
    id: 'rates-availability',
    q: 'How do I ask about rates and availability?',
    a: 'Indicative nightly rates in US dollars are shown with each stay, and the booking calendar adds them up for your dates. Our team confirms the final rate when you book, or you can ask us on WhatsApp.',
    active: true,
  },
];

export default function Faq({ faqs }: { faqs?: FaqConfig[] }) {
  const list = (faqs && faqs.length > 0 ? faqs : defaultFaqs).filter((f) => f.active !== false);

  return (
    <div className="divide-y divide-forest/15 border-y border-forest/15">
      {list.map((f, i) => (
        <Reveal key={f.id || f.q} delay={i * 0.06} y={16}>
          <details className="faq group">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-5 text-left font-serif text-xl font-medium text-forest-deep transition-colors hover:text-forest sm:text-2xl">
              {f.q}
              <Plus className="faq-icon h-5 w-5 shrink-0 text-moss transition-transform duration-300" aria-hidden="true" />
            </summary>
            <p className="max-w-3xl pb-6 pr-10 text-[0.98rem] leading-relaxed text-ink/75">{f.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
