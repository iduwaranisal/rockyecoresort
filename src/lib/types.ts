export type BookingStatus = 'pending' | 'confirmed' | 'blocked' | 'cancelled';
export type BookingSource = 'website' | 'admin' | 'whatsapp' | 'booking_com' | 'walk_in' | 'maintenance';

export interface PhotoAsset {
  src: string;
  w: number;
  h: number;
  alt: string;
  label?: string;
}

export interface RoomSpecs {
  bedrooms: number;
  beds: string;
  bathroom: string;
  hasAC: boolean;
  hasHotWater: boolean;
  hasWifi: boolean;
  hasBalcony: boolean;
  breakfastIncluded: boolean;
}

export interface RoomDoc {
  id: string;
  name: string;
  summary: string;
  description: string;
  features: string[];
  photo: PhotoAsset;
  gallery?: PhotoAsset[];
  mapNo: number;
  pricePerNight: number;
  weekdayRate?: number;
  weekendRate?: number;
  extraGuestRate?: number;
  baseGuests?: number;
  currency: 'USD' | 'LKR';
  maxGuests: number;
  specs?: RoomSpecs;
  active: boolean;
  temporarilyUnavailable?: boolean;
  order: number;
}

export interface BookingDoc {
  _id?: string;
  bookingRef: string;
  roomId: string;
  roomIds?: string[];
  roomName: string;
  isWholeResort?: boolean;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  message: string;
  adminNotes: string;
  status: BookingStatus;
  source: BookingSource;
  totalPrice: number | null;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicBookingSlot {
  roomId: string;
  roomIds?: string[];
  checkIn: string;
  checkOut: string;
  status: 'booked';
}

export interface HeroSlideConfig {
  id: string;
  eyebrow: string;
  headline: string;
  desktop: PhotoAsset;
  mobile?: PhotoAsset;
  focal?: string;
  active: boolean;
}

export interface HeroStatConfig {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export interface FaqConfig {
  id: string;
  q: string;
  a: string;
  active: boolean;
}

export interface SiteConfigDoc {
  _id?: string;
  name: string;
  shortName: string;
  descriptor: string;
  tagline: string;
  poeticLine: string;
  phone: string;
  phoneDigits: string;
  email: string;
  facebookUrl: string;
  bookingUrl: string;
  address: {
    street: string;
    locality: string;
    region: string;
    country: string;
  };
  geo: {
    lat: number;
    lng: number;
  };
  checkInTime: string;
  checkOutTime: string;
  defaultCurrency: 'USD' | 'LKR';
  bookingNotice: string;
  welcomeTitle: string;
  welcomeIntro: string;
  welcomeBody: string;
  teaTitle: string;
  teaBody: string;
  heroSlides: HeroSlideConfig[];
  heroStats: HeroStatConfig[];
  faqs: FaqConfig[];
}

export type ExperienceIconName =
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

export interface ExperienceDoc {
  id: string;
  title: string;
  kicker: string;
  text: string;
  icon: ExperienceIconName;
  photo?: PhotoAsset | null;
  featured: boolean;
  active: boolean;
  order: number;
}

export type FacilityIconName =
  | 'Mountain'
  | 'Waves'
  | 'UtensilsCrossed'
  | 'Flame'
  | 'Trees'
  | 'Coffee'
  | 'Leaf'
  | 'Sparkles';

export interface FacilityDoc {
  id: string;
  label: string;
  kicker: string;
  title: string;
  text: string;
  highlights: string[];
  icon: FacilityIconName;
  photo?: PhotoAsset | null;
  focal?: string;
  mapNo?: number;
  href: string;
  active: boolean;
  order: number;
}

export type GalleryCategory = 'stay' | 'grounds' | 'pavilion' | 'evening';

export interface GalleryDoc {
  id: string;
  src: string;
  w: number;
  h: number;
  alt: string;
  category: GalleryCategory;
  caption: string;
  active: boolean;
  order: number;
}
