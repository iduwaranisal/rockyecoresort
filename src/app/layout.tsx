import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import { site } from '@/config/site';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const description =
  'A small eco-resort among granite boulders, caves and forest near Elpitiya, Galle District. Timber villas and cabanas, a stone-rimmed pool and the Sky Perch, 100 metres from Beraliya Forest Reserve.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Elpitiya, Sri Lanka`,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    'eco resort Elpitiya',
    'Galle rainforest stay',
    'Sinharaja accommodation',
    'Beraliya forest reserve',
    'rock villa Sri Lanka',
    'handmade Artisan Tea Sri Lanka',
  ],
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | Elpitiya, Sri Lanka`,
    description,
    images: [{ url: '/images/hero/pavilion-dusk.jpg', width: 1280, height: 960, alt: 'Timber pavilion lit at dusk on a granite boulder' }],
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#12342a',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: site.name,
  description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/images/hero/pavilion-dusk.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: 'LK',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  sameAs: [site.facebookUrl, site.bookingUrl],
  hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
  contactPoint: { '@type': 'ContactPoint', telephone: site.phone, contactType: 'reservations', availableLanguage: ['English'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} ${playfair.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
