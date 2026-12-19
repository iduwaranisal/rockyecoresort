import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import SitePreloader from '@/components/SitePreloader';
import { site } from '@/config/site';
import { getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteConfig = await getSiteConfig().catch(() => null);

  const name = siteConfig?.name ?? site.name;
  const phone = siteConfig?.phone ?? site.phone;
  const email = siteConfig?.email ?? site.email;
  const address = siteConfig?.address ?? site.address;
  const geo = siteConfig?.geo ?? site.geo;
  const facebookUrl = siteConfig?.facebookUrl ?? site.facebookUrl;
  const bookingUrl = siteConfig?.bookingUrl ?? site.bookingUrl;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name,
    description:
      'A small eco-resort among granite boulders, caves and forest near Elpitiya, Galle District. Timber villas and cabanas, a stone-rimmed pool and the Sky Perch, 100 metres from Beraliya Forest Reserve.',
    url: site.url,
    telephone: phone,
    email,
    image: `${site.url}/images/hero/pavilion-dusk.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      addressCountry: 'LK',
    },
    geo: { '@type': 'GeoCoordinates', latitude: geo.lat, longitude: geo.lng },
    sameAs: [facebookUrl, bookingUrl],
    hasMap: `https://www.google.com/maps?q=${geo.lat},${geo.lng}`,
    contactPoint: { '@type': 'ContactPoint', telephone: phone, contactType: 'reservations', availableLanguage: ['English'] },
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>
      <SitePreloader
        shortName={siteConfig?.shortName ?? site.shortName}
        descriptor={siteConfig?.descriptor ?? site.descriptor}
      />
      <Header siteConfig={siteConfig ?? undefined} />
      <main id="main">{children}</main>
      <Footer siteConfig={siteConfig ?? undefined} />
      <FloatingWhatsApp siteConfig={siteConfig ?? undefined} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
