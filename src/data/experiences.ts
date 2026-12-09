import { photos, type Photo } from './images';

export type IconName =
  | 'waves'
  | 'trees'
  | 'moon'
  | 'leaf'
  | 'flame'
  | 'sprout'
  | 'mountain'
  | 'compass'
  | 'coffee'
  | 'sparkles';

export interface Experience {
  id: string;
  title: string;
  kicker: string;
  text: string;
  icon: IconName;
  photo?: Photo;
}

export const experiences: Experience[] = [
  {
    id: 'pool-and-waterfall',
    title: 'Swim in the stone pool',
    kicker: 'Water',
    text: 'A stone-rimmed pool sits below the granite boulders, with water running down the rock beside it. Swim in the morning, read on its edge in the afternoon. For bigger water, the Adahelena waterfall and its natural swimming pool are five minutes away.',
    icon: 'waves',
    photo: photos.rockPool,
  },
  {
    id: 'sky-perch',
    title: 'Climb to the Sky Perch',
    kicker: 'Stone',
    text: 'A steel staircase winds up the granite to an open deck with long views over the treetops. Come at dawn for the first light, or after dark for a sky with very little between you and the stars.',
    icon: 'mountain',
    photo: photos.skyPerch,
  },
  {
    id: 'evenings',
    title: 'Evenings at the pavilion',
    kicker: 'Fire and light',
    text: 'When the sun drops, rope lights and wicker lanterns come on along the timber pavilion. Gather around the stone fire pit, grill by the pool and stay out under the trees.',
    icon: 'flame',
    photo: photos.pavilionRockDusk,
  },
  {
    id: 'forest',
    title: 'Walk into the rainforest',
    kicker: 'Jungle',
    text: 'Beraliya Forest Reserve begins about 100 metres away. Follow the streams, listen for birds and look for the old caves and boulders. Longer expeditions reach Kanneliya and Sinharaja, about 21 and 35 km away in a straight line.',
    icon: 'trees',
  },
  {
    id: 'artisan-tea',
    title: 'Artisan Tea',
    kicker: 'Craft',
    text: 'Our founder, a veteran tea maker, produces handmade Artisan Tea within the preserve, combining craftsmanship with care for the land. The estate plan includes a handmade tea factory.',
    icon: 'coffee',
  },
  {
    id: 'spice-garden',
    title: 'Spice garden',
    kicker: 'Garden',
    text: 'Cinnamon and black pepper grow near the parking area and the entrance road. A short walk through the garden is the gentlest welcome to the estate.',
    icon: 'sprout',
  },
  {
    id: 'stillness',
    title: 'Stillness and meditation',
    kicker: 'Rest',
    text: 'A meditation area in a quiet corner of the land is set aside for stillness among rock and trees. Bring a book, a mat or nothing at all.',
    icon: 'leaf',
  },
  {
    id: 'day-trips',
    title: 'Waterfalls and day trips',
    kicker: 'Explore',
    text: 'Natural pools, streams and waterfalls lie within minutes to an hour and a half of the resort, with the beaches of Hikkaduwa, Kosgoda and Bentota and Galle Dutch Fort further out. Nature lovers can plan expeditions, wild swimming, tracking and hiking from the gate, and our team can point you toward the best of them.',
    icon: 'compass',
  },
];
