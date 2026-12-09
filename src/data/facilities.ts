import { Coffee, Flame, Leaf, Mountain, Trees, UtensilsCrossed, Waves, type LucideIcon } from 'lucide-react';
import { photos, type Photo } from './images';

export interface Facility {
  id: string;
  /** Short name used in the tab list. */
  label: string;
  kicker: string;
  title: string;
  text: string;
  /** Two or three crisp facts, all taken from the client report, site plan or owner notes. */
  highlights: string[];
  icon: LucideIcon;
  /** Omit when no verified photograph exists; the panel then shows the resort emblem instead. */
  photo?: Photo;
  focal?: string;
  /** Number on the survey site plan and the interactive map, where the feature appears there. */
  mapNo?: number;
  href: string;
}

/**
 * Facilities and signature experiences for the home page showcase.
 * Only features named in the client files (report, site plan, owner notes) appear here. No rates.
 */
export const facilities: Facility[] = [
  {
    id: 'sky-perch',
    label: 'The Sky Perch',
    kicker: 'Stone',
    title: 'Climb above the canopy',
    text: 'A steel staircase winds up the granite to an open deck with long views over the treetops. Come at dawn for the first light, or after dark for a sky with very little between you and the stars.',
    highlights: ['An open deck on a granite boulder', 'Long views over the treetops', 'Reached by a steel stair up the rock'],
    icon: Mountain,
    photo: photos.skyPerch,
    focal: '40% 45%',
    href: '/experiences#sky-perch',
  },
  {
    id: 'stone-pool',
    label: 'Stone pool and waterfall',
    kicker: 'Water',
    title: 'The stone-rimmed pool',
    text: 'A stone-rimmed pool sits below the granite boulders with water running down the rock beside it. Swim in the morning, read on its edge in the afternoon. Bigger water is close by at the Adahelena waterfall.',
    highlights: ['Stone-rimmed, below the granite', 'Adahelena waterfall five minutes away', 'Garden and forest all around'],
    icon: Waves,
    photo: photos.rockPool,
    mapNo: 11,
    href: '/experiences#pool-and-waterfall',
  },
  {
    id: 'pavilion-dining',
    label: 'Pavilion and open-air dining',
    kicker: 'Table',
    title: 'A table in the open air',
    text: 'The timber pavilion is perched on rock with the forest on every side. The open restaurant has a well-equipped kitchen, and a rendezvous parlor makes room for gatherings.',
    highlights: ['Open restaurant, point 9 on the plan', 'Well-equipped kitchen', 'Wicker lanterns and forest views'],
    icon: UtensilsCrossed,
    photo: photos.pavilionLounge,
    focal: '50% 55%',
    mapNo: 9,
    href: '/experiences#dining',
  },
  {
    id: 'evenings',
    label: 'Fire pit and evenings',
    kicker: 'Fire and light',
    title: 'Evenings by the fire',
    text: 'When the sun drops, rope lights come on along the pavilion. Gather around the stone fire pit, grill by the pool, and stay out under the trees.',
    highlights: ['Stone fire pit and barbecue', 'Rope lights from dusk', 'Lantern-lit pavilion'],
    icon: Flame,
    photo: photos.pavilionRockDusk,
    href: '/experiences#evenings',
  },
  {
    id: 'rock-cave',
    label: 'Rock Cave',
    kicker: 'Granite',
    title: 'A retreat against the rock',
    text: 'A two-bedroom retreat set against a granite formation and its cave, in the heart of the estate. Boulders and old stone shape the view from every side.',
    highlights: ['Two bedrooms', 'Beside a natural granite cave', 'In the heart of the estate'],
    icon: Mountain,
    photo: photos.stoneBenches,
    focal: '50% 35%',
    mapNo: 6,
    href: '/explore',
  },
  {
    id: 'rainforest',
    label: 'Beraliya Forest Reserve',
    kicker: 'Jungle',
    title: 'Walk toward the forest reserve',
    text: 'Beraliya Forest Reserve lies just 100 metres away. Listen for birds and look for old caves and boulders among the trees. Longer trips reach Kanneliya and Sinharaja.',
    highlights: ['Forest reserve 100 m away', 'Streams, birdsong, caves and boulders', 'Sinharaja 35 km, Kanneliya 21 km, in a straight line'],
    icon: Trees,
    photo: photos.villaMist,
    focal: '50% 40%',
    href: '/experiences#forest',
  },
  {
    id: 'artisan-tea',
    label: 'Artisan Tea',
    kicker: 'Craft',
    title: 'Handmade tea',
    text: 'Our founder, a veteran tea maker, produces handmade Artisan Tea within the preserve, combining craftsmanship with care for the land.',
    highlights: ['100 percent natural and handmade', 'Handmade tea factory, point 8 on the plan', 'Made by a veteran tea maker'],
    icon: Coffee,
    mapNo: 8,
    href: '/experiences#artisan-tea',
  },
  {
    id: 'stillness',
    label: 'Stillness and wellness',
    kicker: 'Rest',
    title: 'Space for stillness',
    text: 'A meditation area in a quiet corner of the land is set aside for stillness among rock and trees. The site plan also marks an Ayurvedic Medicine Center; ask the team what is on offer today.',
    highlights: ['Meditation area in a quiet corner', 'Ayurvedic Medicine Center on the plan', 'Bring a book, a mat or nothing at all'],
    icon: Leaf,
    mapNo: 7,
    href: '/experiences#stillness',
  },
];
