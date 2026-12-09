import { Coffee, Compass, Flame, Leaf, Moon, Mountain, Sparkles, Sprout, Trees, Waves, type LucideIcon } from 'lucide-react';
import type { IconName } from '@/data/experiences';

const icons: Record<IconName, LucideIcon> = {
  waves: Waves,
  trees: Trees,
  moon: Moon,
  leaf: Leaf,
  flame: Flame,
  sprout: Sprout,
  mountain: Mountain,
  compass: Compass,
  coffee: Coffee,
  sparkles: Sparkles,
};

export default function ExperienceIcon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.5} />;
}
