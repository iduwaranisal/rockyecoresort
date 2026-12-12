import { photos, type Photo } from './images';

export type MapCategory = 'arrival' | 'stay' | 'nature' | 'experience';

export interface MapPoint {
  n: number;
  id: string;
  name: string;
  category: MapCategory;
  /** Position inside the 760 x 520 SVG viewBox. */
  x: number;
  y: number;
  text: string;
  /** Photograph shown in the detail panel. Every point has one. */
  photo: Photo;
  /** object-position for the panel crop. */
  focal?: string;
  /** True when no dedicated photograph exists yet and a nearby view of the estate stands in for it. */
  nearby?: boolean;
}

/**
 * The 13 numbered features from the resort's survey site plan.
 * Positions follow the plan's relative layout. The map is illustrative, not to scale.
 * Copy for features the owner has not yet confirmed as open should be reviewed (see CLAUDE.md, open items).
 */
export const mapPoints: MapPoint[] = [
  { n: 1, id: 'entrance', name: 'Main entrance', category: 'arrival', x: 52, y: 366, text: 'The gate and arrival point on Pituwala Road, marked on the site plan as the main entrance.', photo: photos.villaFront, focal: '50% 50%', nearby: true },
  { n: 2, id: 'parking', name: 'Parking', category: 'arrival', x: 318, y: 452, text: 'Parking on site, close to the entrance road and the spice garden.', photo: photos.villaPoolPavilion, focal: '50% 60%', nearby: true },
  { n: 3, id: 'cinnamon', name: 'Cinnamon garden', category: 'nature', x: 366, y: 436, text: 'Cinnamon grows near the parking area, the first stop of the spice garden.', photo: photos.stoneBenches, focal: '50% 70%', nearby: true },
  { n: 4, id: 'pepper', name: 'Black pepper garden', category: 'nature', x: 414, y: 426, text: 'Black pepper grows next to the cinnamon, part of the estate spice garden.', photo: photos.villaTreelinePortrait, focal: '50% 75%', nearby: true },
  { n: 5, id: 'villa-cabana', name: 'Rockside Villa', category: 'stay', x: 538, y: 292, text: 'A quiet timber villa on the eastern side of the land, beside the granite outcrops and summer hut.', photo: photos.villaTrees, focal: '50% 50%' },
  { n: 6, id: 'rock-cave', name: 'Rock Cave Retreat', category: 'stay', x: 402, y: 214, text: 'A two-bedroom retreat set against a granite formation and its cave, in the heart of the estate.', photo: photos.stoneRoom, focal: '50% 60%' },
  { n: 7, id: 'meditation', name: 'Meditation area', category: 'experience', x: 676, y: 132, text: 'A quiet area in the north-east corner of the land, set aside for stillness among rock and trees.', photo: photos.villaSunsetPortrait, focal: '50% 35%', nearby: true },
  { n: 8, id: 'tea-factory', name: 'Handmade tea factory', category: 'experience', x: 338, y: 324, text: 'Where handmade Artisan Tea is made, the craft at the heart of the estate.', photo: photos.villaMist, focal: '50% 45%', nearby: true },
  { n: 9, id: 'restaurant', name: 'Open restaurant', category: 'experience', x: 296, y: 312, text: 'An open-air restaurant beside a well-equipped kitchen, near the handmade tea factory.', photo: photos.pavilionLounge, focal: '50% 55%' },
  { n: 10, id: 'ayurveda', name: 'Ayurvedic Medicine Center', category: 'experience', x: 286, y: 262, text: 'Marked on the site plan as the Ayurvedic Medicine Center. Ask the team what is currently on offer.', photo: photos.timberRoom, focal: '50% 40%', nearby: true },
  { n: 11, id: 'pool', name: 'Pool', category: 'nature', x: 244, y: 136, text: 'The stone-rimmed pool at the heart of the estate, set below granite boulders.', photo: photos.rockPool, focal: '50% 55%' },
  { n: 12, id: 'villa-wooden', name: 'Wooden Villa', category: 'stay', x: 286, y: 112, text: 'The timber villa beside the pool, with its tall peaked roof and loft bedrooms.', photo: photos.villaPoolDay, focal: '50% 50%' },
  { n: 13, id: 'wooden-cabana', name: 'Wooden Cabana', category: 'stay', x: 330, y: 96, text: 'A timber cabana close to the pool and Wooden Villa.', photo: photos.villaGlass, focal: '50% 50%' },
];

export const categoryMeta: Record<MapCategory, { label: string; color: string }> = {
  arrival: { label: 'Arrival', color: '#6b3f2a' },
  stay: { label: 'Stay', color: '#1c4b3a' },
  nature: { label: 'Garden and water', color: '#3f7f8a' },
  experience: { label: 'Experience', color: '#7a7d36' },
};
