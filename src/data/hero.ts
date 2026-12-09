import { photos, type Photo } from './images';

export interface HeroSlide {
  eyebrow: string;
  headline: string;
  /** Landscape image for tablet and desktop. */
  desktop: Photo;
  /** Portrait image for phones. Falls back to the desktop image. */
  mobile?: Photo;
  /** CSS object-position for the crop. */
  focal?: string;
}

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: 'Elpitiya, Sri Lanka',
    headline: 'Stay where the rock holds the light.',
    desktop: photos.pavilionDusk,
    mobile: photos.pavilionOnRockPortrait,
    focal: '50% 55%',
  },
  {
    eyebrow: 'Timber, water and sky',
    headline: 'A timber villa beside the pool.',
    desktop: photos.villaPoolDay,
    mobile: photos.villaSunsetPortrait,
    focal: '50% 60%',
  },
  {
    eyebrow: 'Stone and water',
    headline: 'The pool beneath the granite.',
    desktop: photos.pavilionWaterfallRock,
    focal: '58% 55%',
  },
  {
    eyebrow: 'Morning in the hills',
    headline: 'The day arrives slowly here.',
    desktop: photos.villaMist,
    mobile: photos.villaTreelinePortrait,
    focal: '45% 50%',
  },
  {
    eyebrow: 'After dark',
    headline: 'When the lanterns come on.',
    desktop: photos.nightAerial,
    mobile: photos.villaNightPortrait,
    focal: '50% 50%',
  },
];

export interface HeroStat {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

/** Figures come from the owner's report and site plan: 0.9215 ha (2.277 acres), 13 numbered features, 4 places to stay (nos. 5, 6, 12, 13), Beraliya Forest Reserve at 100 m. */
export const heroStats: HeroStat[] = [
  { value: 2.3, decimals: 1, label: 'Acres of land' },
  { value: 13, label: 'Places to explore' },
  { value: 4, label: 'Ways to stay' },
  { value: 100, suffix: ' m', label: 'To forest reserve' },
];
