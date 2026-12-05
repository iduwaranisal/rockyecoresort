import { Suspense } from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingClient from '@/components/BookingClient';

export const metadata: Metadata = {
  title: 'Reserve Your Stay — Rocky Life Eco Resort | Elpitiya',
  description:
    'Select your check-in and check-out dates using our dual modern booking calendars at Rocky Life Eco Resort, Elpitiya, Sri Lanka.',
};

export default function BookingPage() {
  return (
    <>
      <Header />

      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(106,115,55,0.22),transparent_55%),linear-gradient(180deg,#071319_0%,#0b1d26_100%)] pt-28 pb-10 sm:pt-36 sm:pb-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 sm:before:w-10 before:bg-brand-gold">
            Instant Date &amp; Suite Planner
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-3 mb-3 leading-tight">
            Select Your Check-In &amp; Check-Out
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#f5f3ee]/75">
            Choose your arrival and departure dates using our two dedicated modern calendars, pick your suite, and confirm directly via WhatsApp or Booking.com — no forms required.
          </p>
        </div>
      </section>

      <main className="bg-abyss py-10 sm:py-14 pb-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <Suspense fallback={<div className="py-10 text-sm text-[#f5f3ee]/70">Loading booking calendars...</div>}>
            <BookingClient />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}
