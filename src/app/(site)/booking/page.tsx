import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import CustomerBookingPanel from '@/components/CustomerBookingPanel';
import PageHero from '@/components/PageHero';
import { photos } from '@/data/images';
import { getPublicAvailability } from '@/lib/bookings';
import { getRooms, getSiteConfig } from '@/lib/resort-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Book Your Stay',
  description:
    'Check live availability and nightly rates in US dollars, choose one or more stays or the whole resort, and request your dates.',
  alternates: { canonical: '/booking' },
};

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ stay?: string | string[] }> }) {
  const params = await searchParams;
  const stay = Array.isArray(params.stay) ? params.stay[0] : params.stay;

  const [rooms, slots, siteConfig] = await Promise.all([
    getRooms(),
    getPublicAvailability({}).catch(() => []),
    getSiteConfig(),
  ]);

  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.country}`;

  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title="Book your stay."
        intro="Choose one stay, combine several, or reserve the entire estate on our live availability calendar."
        photo={photos.villaPoolDay}
        focal="50% 60%"
      />

      <section className="py-16 sm:py-24" id="reserve">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-3xl border border-forest/15 bg-[#fffdf8] p-5 shadow-[0_30px_70px_-50px_rgba(18,52,42,0.6)] sm:p-8">
              <div className="mb-6">
                <h2 className="font-serif text-4xl font-medium text-forest-deep">Availability &amp; Booking</h2>
                <p className="mt-1.5 text-sm text-ink/65">
                  Pick your stays and dates. Your request is saved and sent to our team on WhatsApp. Rates are indicative until we confirm.
                </p>
              </div>
              <CustomerBookingPanel
                rooms={rooms}
                initialSlots={slots}
                siteConfig={siteConfig}
                initialStay={stay}
              />
            </div>
          </div>

          <aside className="flex flex-col gap-5 lg:col-span-4">
            <div className="rounded-3xl border border-forest/15 bg-[#fffdf8] p-6 sm:p-7">
              <h2 className="font-serif text-3xl font-medium text-forest-deep">Stay Information</h2>
              <div className="mt-4 grid gap-4 text-sm text-ink/75">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-deep">Check-in &amp; Check-out</p>
                    <p>
                      Check-in from {siteConfig.checkInTime} · Check-out by {siteConfig.checkOutTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-deep">Location</p>
                    <p>{fullAddress}</p>
                  </div>
                </div>
              </div>
              <Link href="/stay" className="btn btn-ghost mt-6 w-full">
                Compare All Stays
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-3xl bg-forest-deep p-6 text-cream sm:p-7">
              <h2 className="font-serif text-3xl font-medium">Have a question first?</h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Reach our hospitality team for custom itineraries, meal arrangements, or group transfers.
              </p>
              <Link href="/contact" className="btn btn-light mt-6 w-full">
                Go to Contact Page
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
