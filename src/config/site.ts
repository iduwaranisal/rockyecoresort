/**
 * Single source of truth for brand, contact details and navigation.
 * Changing the resort name or a contact detail is a one-line edit here.
 */
export const site = {
  name: 'Rocky Life Eco Resort',
  shortName: 'Rocky Life',
  descriptor: 'Eco Resort',
  tagline: 'Stone, jungle and water in the hills of Elpitiya',
  // Alternative poetic line proposed by the owner's advisor. Used only as supporting copy.
  poeticLine: 'Springs in a Stony Forest',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',

  address: {
    street: '4th mile post, Millagaskanda, Pituwala Road',
    locality: 'Elpitiya',
    region: 'Galle District, Southern Province',
    country: 'Sri Lanka',
  },
  geo: { lat: 6.2511856, lng: 80.1931807 },

  // Carried over from the project's original site data; not in client-source. Owner to confirm (CLAUDE.md, open items).
  phone: '+94 76 690 0500',
  phoneDigits: '94766900500',
  email: 'rockylifeeco@gmail.com',
  facebookUrl: 'https://www.facebook.com/people/Rocky-Life-Eco-Resort/61593033579517/',
  bookingUrl: 'https://www.booking.com/hotel/lk/rocky-life-eco-resort.html',

  nav: [
    { label: 'Stay', href: '/stay' },
    { label: 'Experiences', href: '/experiences' },
    { label: 'Explore', href: '/explore' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.country}`;

export const mapsUrl = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.phoneDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const telLink = `tel:+${site.phoneDigits}`;
