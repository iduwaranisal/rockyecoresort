export interface RoomOption {
  id: string;
  name: string;
  badge: string;
  capacity: string;
  maxGuests: number;
  rate: number;
  image: string;
  shortDesc: string;
  description: string;
  tags: string[];
}

export interface GalleryPhoto {
  src: string;
  cat: 'villa' | 'rooms' | 'rock' | 'pool';
  caption: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const RESORT_INFO = {
  name: 'Rocky Life Eco Resort',
  tagline: 'Welcome to Stone & Jungle Springs',
  address: 'Millagaskanda, 4th mile, Elpitiya-Pituwala-Kahaduwa Road, 80400 Elpitiya, Sri Lanka',
  shortAddress: 'Pituwala Elpitiya, Sri Lanka, 80400',
  phone: '+94 76 690 0500',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=%2B94766900500',
  facebookUrl: 'https://www.facebook.com/people/Rocky-Life-Eco-Resort/61593033579517/',
  bookingUrl: 'https://www.booking.com/hotel/lk/rocky-life-eco-resort.html',
  coordinates: { lat: 6.2511856, lng: 80.1931807 },
  mapsUrl: 'https://www.google.com/maps?q=6.2511856,80.1931807',
  checkInWindow: '2:00 PM – 11:00 PM (14:00 – 23:00)',
  checkOutWindow: '10:00 AM – 11:00 AM (10:00 – 11:00)',
};

export const ROOM_OPTIONS: RoomOption[] = [
  {
    id: 'entire-villa',
    name: 'Entire Villa',
    badge: 'Exclusive Buyout • Up to 12 Guests',
    capacity: 'Up to 12 Guests',
    maxGuests: 12,
    rate: 36000,
    image: '/images/fb/f03.jpg',
    shortDesc: '5 Bedrooms • Private Pool & BBQ Deck',
    description:
      'Full private access to all 5 bedrooms, the A-frame chalet, natural rock pool, BBQ deck, and lush gardens.',
    tags: ['5 Bedrooms', 'Private Pool Access', 'BBQ Deck', 'Free WiFi & AC'],
  },
  {
    id: 'upper-villa',
    name: 'Upper Villa Suite',
    badge: 'Group Suite • Up to 6 Guests',
    capacity: 'Up to 6 Guests',
    maxGuests: 6,
    rate: 20000,
    image: '/images/fb/f04.jpg',
    shortDesc: '3 Double Rooms • Living Room • Pantry',
    description:
      'Elevated A-frame timber floor featuring 3 Double Rooms, a dedicated Living Room, and private Pantry.',
    tags: ['3 Double Rooms', 'Living Room', 'Pantry', 'Mountain View'],
  },
  {
    id: 'family-room',
    name: 'Family Room',
    badge: 'Pool & Mountain View • 4–6 Guests',
    capacity: '4–6 Guests',
    maxGuests: 6,
    rate: 15000,
    image: '/images/booking/b06.jpg',
    shortDesc: '2 Queen / 3 Full Beds • Pool & Mountain View',
    description:
      'Spacious air-conditioned family accommodation with 2 queen beds (or 3 full beds), terrace, and private bath with tub.',
    tags: ['2 Queen / 3 Full Beds', 'Private Terrace', 'Bath & Bidet'],
  },
  {
    id: 'harvest-view',
    name: 'Harvest View Room',
    badge: 'Superior Double • 2 Guests',
    capacity: '2 Guests',
    maxGuests: 2,
    rate: 8000,
    image: '/images/fb/f07.jpg',
    shortDesc: 'Superior Double • Garden & Harvest View',
    description:
      'Cozy timber-lined double suite overlooking verdant paddy and garden vistas, with AC, TV, kettle, and private bath.',
    tags: ['1 Full Bed', 'Flat-Screen TV', 'Electric Kettle'],
  },
  {
    id: 'rocky-vista',
    name: 'Rocky Vista Room',
    badge: 'Superior Double • 2 Guests',
    capacity: '2 Guests',
    maxGuests: 2,
    rate: 8000,
    image: '/images/fb/f05.jpg',
    shortDesc: 'Superior Double • Granite Rock & Pool View',
    description:
      'Direct views of the granite boulder springs and natural pool, equipped with AC, hairdryer, bidet, and private shower.',
    tags: ['1 Full Bed', 'Rock & Pool View', 'Private Bath'],
  },
  {
    id: 'misty-hills',
    name: 'Misty Hills View Room',
    badge: 'Superior Double • 2 Guests',
    capacity: '2 Guests',
    maxGuests: 2,
    rate: 8000,
    image: '/images/booking/b07.jpg',
    shortDesc: 'Superior Double • Elpitiya Mountain View',
    description:
      'Wake up to morning mist drifting across the Elpitiya hills. Includes AC, wardrobe, electric kettle, and free WiFi.',
    tags: ['1 Full Bed', 'Mountain View', 'Smoke-Free'],
  },
];

export const BITE_MENU = [
  { item: 'Chicken Devilled (1kg)', price: 'LKR 3,600' },
  { item: 'Pork Curry (1kg)', price: 'LKR 4,200' },
  { item: 'Prawns Devilled (1kg)', price: 'LKR 4,000' },
  { item: 'Cuttle Fish (1kg)', price: 'LKR 3,800' },
  { item: 'Fish Devilled (1kg)', price: 'LKR 2,400' },
  { item: 'Sausage Devilled (1kg)', price: 'LKR 2,600' },
  { item: 'French Fries (1kg)', price: 'LKR 3,600' },
  { item: 'Vegi Salad / Boiled Cassava', price: 'LKR 1,300 / 800' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: '/images/fb/f03.jpg', cat: 'villa', caption: 'Main A-Frame Timber Villa, Natural Rock Pool & Sky Perch at Night' },
  { src: '/images/fb/f06.jpg', cat: 'pool', caption: 'Stone BBQ Fire Pit, Natural Swimming Pool & Main Villa' },
  { src: '/images/fb/f23.jpg', cat: 'rock', caption: 'Sky Perch — Elevated 70ft Granite Boulder Viewing Deck' },
  { src: '/images/fb/f24.jpg', cat: 'pool', caption: 'Natural Rock Waterfall Cascading into the Stone Pool' },
  { src: '/images/fb/f04.jpg', cat: 'rooms', caption: 'A-Frame Upper Loft Bedroom with Timber Ceiling & Canopy' },
  { src: '/images/fb/f07.jpg', cat: 'rooms', caption: 'Cozy Timber Double Room with Handcrafted Headboard' },
  { src: '/images/fb/f16.jpg', cat: 'rock', caption: 'Illuminated Rock-Top Sanctuary Perched on Natural Boulder' },
  { src: '/images/cover.jpg', cat: 'villa', caption: 'Millagaskanda Estate Spice & Herbal Garden Stone Entrance' },
  { src: '/images/fb/f17.jpg', cat: 'villa', caption: 'Covered Pavilion Lounge with Woven Bamboo Lanterns' },
  { src: '/images/fb/f05.jpg', cat: 'rooms', caption: 'Poolside Suite View Looking Out Toward the Natural Springs' },
  { src: '/images/booking/b01.jpg', cat: 'villa', caption: 'Timber Chalet Exterior Surrounded by Lush Greenery' },
  { src: '/images/booking/b02.jpg', cat: 'rooms', caption: 'Spacious Guest Bedroom with Garden-Facing Windows' },
  { src: '/images/booking/b03.jpg', cat: 'villa', caption: 'Private Wooden Chalet Surrounded by Tropical Foliage' },
  { src: '/images/booking/b04.jpg', cat: 'rooms', caption: 'Modern Private Bathroom with Bidet, Shower & Toiletries' },
  { src: '/images/booking/b05.jpg', cat: 'villa', caption: 'Main Accommodation Building in Peaceful Millagaskanda' },
  { src: '/images/booking/b06.jpg', cat: 'rooms', caption: 'Twin / Family Room Configuration with Natural Light' },
  { src: '/images/booking/b07.jpg', cat: 'rooms', caption: 'Superior Double Room with Crisp Linens & Comfort Pillows' },
  { src: '/images/booking/b08.jpg', cat: 'villa', caption: 'Eco Chalet Architecture Blended into the Jungle Canopy' },
  { src: '/images/booking/b09.jpg', cat: 'pool', caption: 'Outdoor Garden Seating & Picnic Benches Under the Trees' },
  { src: '/images/booking/b10.jpg', cat: 'rooms', caption: 'Thoughtful Room Touches & Relaxed Eco-Villa Comfort' },
  { src: '/images/booking/b11.jpg', cat: 'rooms', caption: 'Bright Window-Side Bed Detail Overlooking the Hills' },
  { src: '/images/fb/f15.jpg', cat: 'rock', caption: 'Warm Lantern Glow Along the Elevated Rock-Top Deck' },
  { src: '/images/fb/f08.jpg', cat: 'rock', caption: 'Dusk Over the Giant Granite Boulder & Canopy Suite' },
  { src: '/images/fb/f09.jpg', cat: 'rooms', caption: 'Mosquito-Netted Eco Suite for Restful Jungle Nights' },
  { src: '/images/fb/f11.jpg', cat: 'rooms', caption: 'Warm Timber Interior & Comfortable Bedding' },
  { src: '/images/fb/f12.jpg', cat: 'villa', caption: 'Evening Ambience Across the Stone & Jungle Grounds' },
  { src: '/images/fb/f13.jpg', cat: 'rooms', caption: 'Clean Indoor Vanity & Fresh Towel Presentation' },
  { src: '/images/fb/f18.jpg', cat: 'villa', caption: 'Ambient Resort Lighting After Sunset in Elpitiya' },
  { src: '/images/fb/f19.jpg', cat: 'pool', caption: 'Lush Estate Grounds & Natural Rock Formations' },
  { src: '/images/fb/f10.jpg', cat: 'pool', caption: 'Poolside Courtyard & Covered Dining Pavilion' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Does Rocky Life Eco Resort have a swimming pool?',
    a: 'Yes, the resort features a natural spring-fed stone swimming pool fed by cascading water down natural granite boulders, surrounded by garden and mountain views.',
  },
  {
    q: 'What types of rooms and packages can I book?',
    a: 'You can book individual Superior Double rooms (Harvest View, Rocky Vista, Misty Hills View at LKR 8,000/night), the Family Room (LKR 15,000/night), the Upper Villa Suite for up to 6 guests (LKR 20,000/night), or the Entire Villa for up to 12 guests (LKR 36,000/night). All rates include breakfast.',
  },
  {
    q: 'What are the check-in and check-out times?',
    a: 'Check-in is from 14:00 to 23:00 (2:00 PM – 11:00 PM), and check-out is from 10:00 to 11:00 (10:00 AM – 11:00 AM).',
  },
  {
    q: 'What makes the Sky Perch room unique?',
    a: "In addition to the main building's bedrooms, Rocky Life Eco Resort features a one-of-a-kind elevated space situated on a natural granite rock approximately 70 feet above the ground, offering open-sky views ideal for stargazing.",
  },
  {
    q: 'How far is the resort from Elpitiya center and Koggala Airport?',
    a: 'The resort is 6 km from the center of Elpitiya and 45 km (28 miles) from Koggala Airport. Polhunnawa Forest is 12 km away, Madu Ganga Safari is 20–25 km, and Galle Fort is 40–45 km.',
  },
  {
    q: 'Are WiFi and private parking available?',
    a: 'Yes, free WiFi is available in all areas of the resort, and free private on-site parking is provided with no reservation needed.',
  },
];

