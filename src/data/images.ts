export type ImageCategory = 'stay' | 'grounds' | 'pavilion' | 'evening';

export interface Photo {
  src: string;
  w: number;
  h: number;
  alt: string;
}

export interface GalleryPhoto extends Photo {
  category: ImageCategory;
  caption: string;
}

function p(src: string, w: number, h: number, alt: string): Photo {
  return { src: `/images/${src}.jpg`, w, h, alt };
}

export const photos = {
  // hero
  pavilionDusk: p('hero/pavilion-dusk', 1280, 960, 'Timber pavilion lit with warm rope lights at dusk, set on a granite boulder among forest trees'),
  pavilionOnRockPortrait: p('hero/pavilion-on-rock-portrait', 960, 1280, 'Stilted timber pavilion with rope lights perched on a massive rock face'),
  villaPoolDay: p('hero/villa-pool-day', 1280, 960, 'A-frame timber villa beside a stone-rimmed pool and fire pit under a blue sky'),
  villaSunsetPortrait: p('hero/villa-sunset-portrait', 957, 1280, 'A-frame villa seen through tree branches in golden evening light'),
  pavilionWaterfallRock: p('hero/pavilion-waterfall-rock', 1600, 1200, 'Open pavilion beside a granite boulder and the stone-rimmed pool, with guests walking by the water'),
  villaMist: p('hero/villa-morning-mist', 1280, 854, 'Timber and stone villa with morning mist over the Elpitiya hills'),
  villaTreelinePortrait: p('hero/villa-treeline-portrait', 960, 1280, 'Timber villa among tall trees above the green valley'),
  nightAerial: p('hero/night-aerial', 1125, 802, 'Night view of the resort grounds, pool and lit pavilion among the trees'),
  villaNightPortrait: p('hero/villa-night-portrait', 960, 1280, 'A-frame villa glowing at night beneath a deep blue sky'),
  villaNightBench: p('hero/villa-night-bench', 960, 1280, 'Lit A-frame villa at night with a wooden bench on the rock in the foreground'),

  // stay
  loftBedSwan: p('stay/loft-bed-swan', 1280, 960, 'Loft bed in the A-frame villa with red cushions and a towel swan under a timber ceiling'),
  loftBedCurtains: p('stay/loft-bed-curtains', 1280, 960, 'A-frame loft bedroom with white drapes and a triangular window'),
  loftBedPeak: p('stay/loft-bed-peak-window', 1280, 960, 'Double bed beneath the peaked timber ceiling of the Upper Villa'),
  loftBedOpen: p('stay/loft-bed-open-window', 1600, 1200, 'Loft bed beside an open window with forest views'),
  bambooHearts: p('stay/bamboo-room-hearts', 1280, 960, 'Timber double room with bamboo blinds and a red throw'),
  bambooRed: p('stay/bamboo-room-red-cushions', 1280, 960, 'Bright double room with bamboo blinds, white linen and red cushions'),
  bambooWindow: p('stay/bamboo-room-window-bed', 1280, 960, 'Double bed by a window with a view of the garden'),
  roomPoolView: p('stay/room-pool-view', 1280, 960, 'Room with a window opening onto the stone pool and granite boulders'),
  stoneRoom: p('stay/stone-wall-room', 1280, 852, 'Room with a natural stone wall, polished timber floor and two beds'),
  timberRoom: p('stay/timber-room-glass', 960, 1280, 'Warm timber room with glass doors to the outside and a pendant lamp'),
  bathroom: p('stay/bathroom', 960, 1280, 'Bathroom with a shower, basin and timber door'),
  villaFront: p('stay/villa-front', 1024, 683, 'Front of the timber and stone villa surrounded by palms'),
  villaGlass: p('stay/villa-glass-front', 1024, 683, 'Timber A-frame villa with a tall glazed front'),
  villaTrees: p('stay/villa-through-trees', 1024, 683, 'Villa roof and timber balcony framed by garden trees'),

  // place
  rockPool: p('place/rock-pool', 1280, 960, 'Stone-rimmed pool with a swimmer, surrounded by garden and forest'),
  poolGrill: p('place/pool-evening-grill', 1280, 960, 'Charcoal grill beside the pool at the end of the day'),
  pavilionLounge: p('place/pavilion-lounge', 1280, 960, 'Open-air pavilion lounge with wicker pendant lamps and forest views'),
  pavilionAboveRock: p('place/pavilion-above-rock', 1280, 960, 'Pavilion rising above a dark granite boulder in dense forest'),
  pavilionRockDusk: p('place/pavilion-rock-dusk', 1280, 960, 'Guests gathered on the rock in front of the glowing pavilion at dusk'),
  pavilionNight: p('place/pavilion-night', 1280, 800, 'Lit pavilion seen from above at night'),
  villaPoolPavilion: p('place/villa-pool-pavilion', 1600, 1200, 'Villa, pool and pavilion together in the garden under a clear sky'),
  skyPerch: p('place/sky-perch', 1600, 1200, 'Steel staircase climbing the granite boulder to the Sky Perch deck'),
  stoneBenches: p('place/stone-benches', 1024, 683, 'Dark stone benches and table set on the lawn below a rock face'),
} satisfies Record<string, Photo>;

export const gallery: GalleryPhoto[] = [
  { ...photos.villaPoolDay, category: 'grounds', caption: 'The A-frame villa, pool and fire pit' },
  { ...photos.pavilionRockDusk, category: 'pavilion', caption: 'Dusk on the rock below the pavilion' },
  { ...photos.rockPool, category: 'grounds', caption: 'The stone-rimmed pool' },
  { ...photos.loftBedSwan, category: 'stay', caption: 'Loft bedroom in the A-frame villa' },
  { ...photos.pavilionWaterfallRock, category: 'pavilion', caption: 'Pavilion, boulder and pool' },
  { ...photos.skyPerch, category: 'grounds', caption: 'The staircase to the Sky Perch' },
  { ...photos.villaNightPortrait, category: 'evening', caption: 'The villa after dark' },
  { ...photos.stoneRoom, category: 'stay', caption: 'Stone-walled room' },
  { ...photos.pavilionLounge, category: 'pavilion', caption: 'Pavilion lounge with forest views' },
  { ...photos.villaMist, category: 'grounds', caption: 'Morning mist over the hills' },
  { ...photos.nightAerial, category: 'evening', caption: 'The grounds at night' },
  { ...photos.bambooHearts, category: 'stay', caption: 'Timber double room' },
  { ...photos.pavilionAboveRock, category: 'pavilion', caption: 'Pavilion above the granite' },
  { ...photos.roomPoolView, category: 'stay', caption: 'A room that looks onto the pool' },
  { ...photos.villaSunsetPortrait, category: 'grounds', caption: 'Golden hour through the trees' },
  { ...photos.pavilionNight, category: 'evening', caption: 'The pavilion lit for the evening' },
  { ...photos.loftBedPeak, category: 'stay', caption: 'Beneath the peaked timber ceiling' },
  { ...photos.poolGrill, category: 'evening', caption: 'Grill by the pool' },
  { ...photos.stoneBenches, category: 'grounds', caption: 'Stone benches below the rock face' },
  { ...photos.bambooRed, category: 'stay', caption: 'Bright double room' },
  { ...photos.villaNightBench, category: 'evening', caption: 'A bench on the rock, the villa glowing behind' },
  { ...photos.villaTreelinePortrait, category: 'grounds', caption: 'The villa above the green valley' },
  { ...photos.loftBedOpen, category: 'stay', caption: 'Loft bed beside an open window' },
  { ...photos.timberRoom, category: 'stay', caption: 'Timber room with glass doors' },
  { ...photos.villaPoolPavilion, category: 'grounds', caption: 'Villa, pool and pavilion' },
  { ...photos.bathroom, category: 'stay', caption: 'Bathroom' },
  { ...photos.villaGlass, category: 'grounds', caption: 'The glazed front of the villa' },
];

export const galleryFilters: { id: 'all' | ImageCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'stay', label: 'Rooms' },
  { id: 'grounds', label: 'Grounds and pool' },
  { id: 'pavilion', label: 'Pavilion' },
  { id: 'evening', label: 'Evenings' },
];
