import { photos, type Photo } from './images';

export interface Room {
  id: string;
  name: string;
  /** Short line under the name. */
  summary: string;
  description: string;
  features: string[];
  photo: Photo;
  /** Number on the survey site plan and the interactive map. */
  mapNo: number;
}

/**
 * The four places to stay marked on the resort's survey site plan (client-source/report):
 * no. 5 Villa Cabana, no. 6 Rock Cave (2 bed room), no. 12 Villa Wooden, no. 13 Wooden Cabana.
 * The plan does not state capacities, room counts, amenities, meal plans or prices, so none are published.
 * Guests ask the team for those details (see CLAUDE.md, open items).
 */
export const rooms: Room[] = [
  {
    id: 'villa-wooden',
    name: 'Villa Wooden',
    summary: 'The timber A-frame beside the pool',
    description:
      'The tall-roofed timber villa stands beside the stone-rimmed pool, with loft bedrooms under a peaked timber ceiling and the granite close by.',
    features: ['Timber A-frame with a peaked roof', 'Loft bedrooms', 'Beside the stone-rimmed pool'],
    photo: photos.villaPoolDay,
    mapNo: 12,
  },
  {
    id: 'wooden-cabana',
    name: 'Wooden Cabana',
    summary: 'A timber cabana close to the pool',
    description:
      'A timber cabana set close to the pool and Villa Wooden, among the boulders and trees.',
    features: ['Timber cabana', 'Close to the pool', 'Among boulders and trees'],
    photo: photos.villaGlass,
    mapNo: 13,
  },
  {
    id: 'villa-cabana',
    name: 'Villa Cabana',
    summary: 'A cabin beside the rock outcrops',
    description:
      'A cabin on the eastern side of the land, set among rock outcrops and close to the summer hut.',
    features: ['Timber cabin', 'Beside rock outcrops', 'Near the summer hut'],
    photo: photos.villaTrees,
    mapNo: 5,
  },
  {
    id: 'rock-cave',
    name: 'Rock Cave',
    summary: 'A two-bedroom retreat against the granite',
    description:
      'A two-bedroom retreat set against a granite formation and its cave, in the heart of the estate, with boulders and old stone on every side.',
    features: ['Two bedrooms', 'Beside a granite cave', 'In the heart of the estate'],
    photo: photos.stoneBenches,
    mapNo: 6,
  },
];

/** Rooms and inclusions are shared on request; nothing here is a published rate. */
export const ratesPrompt = 'Inquire for rates';
