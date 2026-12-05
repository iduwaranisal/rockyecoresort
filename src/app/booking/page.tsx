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

      <section className="booking-hero">
        <div className="container">
          <span className="eyebrow">Instant Date &amp; Suite Planner</span>
          <h1 className="display-title" style={{ fontSize: 'clamp(2.3rem, 4.5vw, 3.8rem)', margin: '12px 0 10px' }}>
            Select Your Check-In &amp; Check-Out
          </h1>
          <p style={{ color: 'var(--text-light-muted)', maxWidth: '640px' }}>
            Choose your arrival and departure dates using our two dedicated modern calendars, pick your suite, and confirm directly via WhatsApp or Booking.com — no forms required.
          </p>
        </div>
      </section>

      <main className="booking-workspace">
        <div className="container">
          <Suspense fallback={<div style={{ padding: '40px 0', color: 'var(--text-light-muted)' }}>Loading booking calendars...</div>}>
            <BookingClient />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}

