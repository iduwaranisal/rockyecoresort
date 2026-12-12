import { getDb } from './mongodb';
import { site as defaultSite } from '@/config/site';
import { heroSlides as defaultHeroSlides, heroStats as defaultHeroStats } from '@/data/hero';
import { experiences as defaultExperiences } from '@/data/experiences';
import { facilities as defaultFacilities } from '@/data/facilities';
import { gallery as defaultGallery, photos } from '@/data/images';
import type {
  ExperienceDoc,
  FacilityDoc,
  FacilityIconName,
  GalleryDoc,
  RoomDoc,
  SiteConfigDoc,
} from './types';

/** Nightly rates are indicative estimates in US dollars until the owner confirms them; edit them in the admin. */
export const DEFAULT_ROOMS_SEED: RoomDoc[] = [
  {
    id: 'villa-wooden',
    name: 'Wooden Villa',
    summary: 'The tall-roofed timber A-frame beside the stone pool',
    description:
      'Set beside the stone-rimmed pool, the tall-roofed timber villa opens onto granite boulders and forest canopy, with loft sleeping space under a peaked wooden ceiling.',
    features: ['Timber A-frame with peaked roof', 'Loft bedroom space', 'Direct poolside setting'],
    photo: { ...photos.villaPoolDay, label: 'Exterior View' },
    gallery: [
      { ...photos.villaPoolDay, label: 'Exterior View' },
      { ...photos.loftBedSwan, label: 'Bedroom' },
      { ...photos.bathroom, label: 'Bathroom' },
      { ...photos.loftBedCurtains, label: 'Interior Design' },
      { ...photos.villaPoolPavilion, label: 'Surrounding Nature' },
    ],
    mapNo: 12,
    pricePerNight: 45,
    weekdayRate: 45,
    weekendRate: 55,
    extraGuestRate: 0,
    baseGuests: 2,
    currency: 'USD',
    maxGuests: 4,
    specs: {
      bedrooms: 2,
      beds: '2 Double Beds',
      bathroom: 'Private en-suite bathroom',
      hasAC: false,
      hasHotWater: true,
      hasWifi: true,
      hasBalcony: true,
      breakfastIncluded: false,
    },
    active: true,
    temporarilyUnavailable: false,
    order: 1,
  },
  {
    id: 'wooden-cabana',
    name: 'Wooden Cabana',
    summary: 'An intimate timber cabana near the pool and boulders',
    description:
      'A cosy timber cabana set among granite boulders and garden trees, just steps from the stone-rimmed pool and main pavilion.',
    features: ['Warm timber interior', 'Steps from the stone pool', 'Surrounded by boulders and trees'],
    photo: { ...photos.villaGlass, label: 'Exterior View' },
    gallery: [
      { ...photos.villaGlass, label: 'Exterior View' },
      { ...photos.bambooHearts, label: 'Bedroom' },
      { ...photos.bathroom, label: 'Bathroom' },
      { ...photos.timberRoom, label: 'Interior Design' },
      { ...photos.villaFront, label: 'Surrounding Nature' },
    ],
    mapNo: 13,
    pricePerNight: 30,
    weekdayRate: 30,
    weekendRate: 35,
    extraGuestRate: 0,
    baseGuests: 2,
    currency: 'USD',
    maxGuests: 2,
    specs: {
      bedrooms: 1,
      beds: '1 Double Bed',
      bathroom: 'Private en-suite bathroom',
      hasAC: false,
      hasHotWater: true,
      hasWifi: true,
      hasBalcony: true,
      breakfastIncluded: false,
    },
    active: true,
    temporarilyUnavailable: false,
    order: 2,
  },
  {
    id: 'villa-cabana',
    name: 'Rockside Villa',
    summary: 'A quiet timber villa beside eastern rock outcrops',
    description:
      'Positioned on the quieter eastern side of the estate among natural granite outcrops, with leafy garden views and close access to the summer hut.',
    features: ['Eastern hillside privacy', 'Beside granite rock outcrops', 'Garden and forest views'],
    photo: { ...photos.villaTrees, label: 'Exterior View' },
    gallery: [
      { ...photos.villaTrees, label: 'Exterior View' },
      { ...photos.bambooRed, label: 'Bedroom' },
      { ...photos.bathroom, label: 'Bathroom' },
      { ...photos.bambooWindow, label: 'Interior Design' },
      { ...photos.villaTreelinePortrait, label: 'Surrounding Nature' },
    ],
    mapNo: 5,
    pricePerNight: 35,
    weekdayRate: 35,
    weekendRate: 42,
    extraGuestRate: 0,
    baseGuests: 2,
    currency: 'USD',
    maxGuests: 3,
    specs: {
      bedrooms: 1,
      beds: '1 Double Bed',
      bathroom: 'Private en-suite bathroom',
      hasAC: false,
      hasHotWater: true,
      hasWifi: true,
      hasBalcony: true,
      breakfastIncluded: false,
    },
    active: true,
    temporarilyUnavailable: false,
    order: 3,
  },
  {
    id: 'rock-cave',
    name: 'Rock Cave Retreat',
    summary: 'A two-bedroom stone-walled retreat beside the granite cave',
    description:
      'A distinctive two-bedroom retreat built against a natural granite rock formation and cave in the heart of the estate, combining cool stone walls with polished timber floors.',
    features: ['Two private bedrooms', 'Natural stone wall interior', 'Beside a granite cave formation'],
    photo: { ...photos.stoneRoom, label: 'Bedroom & Stone Wall' },
    gallery: [
      { ...photos.stoneRoom, label: 'Interior Design' },
      { ...photos.loftBedOpen, label: 'Bedroom' },
      { ...photos.bathroom, label: 'Bathroom' },
      { ...photos.roomPoolView, label: 'Poolside View' },
      { ...photos.stoneBenches, label: 'Surrounding Nature' },
    ],
    mapNo: 6,
    pricePerNight: 60,
    weekdayRate: 60,
    weekendRate: 70,
    extraGuestRate: 10,
    baseGuests: 2,
    currency: 'USD',
    maxGuests: 4,
    specs: {
      bedrooms: 2,
      beds: '2 Double Beds',
      bathroom: 'Private en-suite bathroom',
      hasAC: false,
      hasHotWater: true,
      hasWifi: true,
      hasBalcony: false,
      breakfastIncluded: false,
    },
    active: true,
    temporarilyUnavailable: false,
    order: 4,
  },
];

const DEFAULT_FAQS = [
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
    q: 'How do I check availability and rates?',
    a: 'Indicative nightly rates in US dollars are shown with each stay, and the booking calendar adds them up for your dates. Our team confirms the final rate when you book, or you can ask us on WhatsApp.',
    active: true,
  },
];

const FACILITY_ICON_BY_ID: Record<string, FacilityIconName> = {
  'sky-perch': 'Mountain',
  'stone-pool': 'Waves',
  'pavilion-dining': 'UtensilsCrossed',
  evenings: 'Flame',
  'rock-cave': 'Mountain',
  rainforest: 'Trees',
  'artisan-tea': 'Coffee',
  stillness: 'Leaf',
};

export const DEFAULT_SITE_CONFIG_SEED: SiteConfigDoc = {
  _id: 'main',
  name: defaultSite.name,
  shortName: defaultSite.shortName,
  descriptor: defaultSite.descriptor,
  tagline: defaultSite.tagline,
  poeticLine: defaultSite.poeticLine,
  phone: defaultSite.phone,
  phoneDigits: defaultSite.phoneDigits,
  email: defaultSite.email,
  facebookUrl: defaultSite.facebookUrl,
  bookingUrl: defaultSite.bookingUrl,
  address: { ...defaultSite.address },
  geo: { ...defaultSite.geo },
  checkInTime: '14:00',
  checkOutTime: '11:00',
  defaultCurrency: 'USD',
  bookingNotice: 'Selected dates are held on our calendar upon submission and confirmed by our team.',
  welcomeTitle: 'A quiet place built into the rock.',
  welcomeIntro:
    'Rocky Life Eco Resort sits on a hillside of granite in Millagaskanda, six kilometres from Elpitiya town and a world away from it. Boulders, caves and a small lake share the land with forest trees, birdsong and the sound of water.',
  welcomeBody:
    'Timber villas, a stone-rimmed pool and an open-air pavilion have been built to sit lightly among the stones. Stay a night, or stay a week; the pace here is yours.',
  teaTitle: 'Craftsmanship and conservation, in every cup.',
  teaBody:
    'Our founder, a veteran tea maker, produces 100 percent natural, handmade Artisan Tea within the preserve, combining craftsmanship with care for the land around it.',
  heroSlides: defaultHeroSlides.map((s, idx) => ({
    id: `slide-${idx + 1}`,
    eyebrow: s.eyebrow,
    headline: s.headline,
    desktop: { ...s.desktop },
    mobile: s.mobile ? { ...s.mobile } : undefined,
    focal: s.focal,
    active: true,
  })),
  heroStats: defaultHeroStats.map((st) => ({ ...st })),
  faqs: DEFAULT_FAQS,
};

export const DEFAULT_EXPERIENCES_SEED: ExperienceDoc[] = defaultExperiences.map((e, i) => ({
  id: e.id,
  title: e.title,
  kicker: e.kicker,
  text: e.text,
  icon: e.icon,
  photo: e.photo ? { ...e.photo } : null,
  featured: Boolean(e.photo),
  active: true,
  order: i + 1,
}));

export const DEFAULT_FACILITIES_SEED: FacilityDoc[] = defaultFacilities.map((f, i) => ({
  id: f.id,
  label: f.id === 'rock-cave' ? 'Rock Cave Retreat' : f.label,
  kicker: f.kicker,
  title: f.title,
  text: f.text.replace(/rendezvous parlor/gi, 'Common Lounge'),
  highlights: [...f.highlights],
  icon: FACILITY_ICON_BY_ID[f.id] ?? 'Sparkles',
  photo: f.photo ? { ...f.photo } : null,
  focal: f.focal,
  mapNo: f.mapNo,
  href: f.href,
  active: true,
  order: i + 1,
}));

export const DEFAULT_GALLERY_SEED: GalleryDoc[] = defaultGallery.map((g, i) => ({
  id: `photo-${i + 1}`,
  src: g.src,
  w: g.w,
  h: g.h,
  alt: g.alt,
  category: g.category,
  caption: g.caption,
  active: true,
  order: i + 1,
}));

let seedPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

async function runSeed(): Promise<void> {
  const db = await getDb();

  const [roomCount, configDoc, expCount, facCount, galCount] = await Promise.all([
    db.collection('rooms').estimatedDocumentCount(),
    db.collection('site_config').findOne({ _id: 'main' as never }),
    db.collection('experiences').estimatedDocumentCount(),
    db.collection('facilities').estimatedDocumentCount(),
    db.collection('gallery').estimatedDocumentCount(),
  ]);

  if (roomCount === 0) {
    await db.collection('rooms').insertMany(DEFAULT_ROOMS_SEED);
  } else {
    // Non-destructive enrichment for previously seeded default rooms that lack specs/gallery or still have old draft names
    const legacyRename: Record<string, string> = {
      'Villa Wooden': 'Wooden Villa',
      'Villa Cabana': 'Rockside Villa',
      'Rock Cave': 'Rock Cave Retreat',
    };
    for (const seedRoom of DEFAULT_ROOMS_SEED) {
      const existing = await db.collection('rooms').findOne({ id: seedRoom.id });
      if (!existing) continue;
      const patch: Record<string, unknown> = {};
      if (!existing.specs) patch.specs = seedRoom.specs;
      if (!existing.gallery || existing.gallery.length === 0) patch.gallery = seedRoom.gallery;
      if (existing.id === 'rock-cave' && existing.photo?.src === '/images/place/stone-benches.jpg') {
        patch.photo = seedRoom.photo;
      }
      if (typeof existing.name === 'string' && legacyRename[existing.name]) {
        patch.name = legacyRename[existing.name];
      }
      if (existing.id === 'wooden-cabana' && typeof existing.description === 'string' && existing.description.includes('Villa Wooden')) {
        patch.description = seedRoom.description;
      }
      if (Object.keys(patch).length > 0) {
        await db.collection('rooms').updateOne({ id: seedRoom.id }, { $set: patch });
      }
    }
  }

  if (!configDoc) {
    await db.collection('site_config').insertOne(DEFAULT_SITE_CONFIG_SEED as never);
  }

  if (expCount === 0) {
    await db.collection('experiences').insertMany(DEFAULT_EXPERIENCES_SEED);
  }

  if (facCount === 0) {
    await db.collection('facilities').insertMany(DEFAULT_FACILITIES_SEED);
  }

  if (galCount === 0) {
    await db.collection('gallery').insertMany(DEFAULT_GALLERY_SEED);
  }
}
