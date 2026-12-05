import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import ScrollEffects from '@/components/ScrollEffects';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'Rocky Life Eco Resort — Stone & Jungle Springs | Elpitiya, Sri Lanka',
  description:
    'Rocky Life Eco Resort in Millagaskanda, Elpitiya, Sri Lanka. Experience our 70ft Sky Perch boulder suite, natural rock spring pool, handcrafted A-frame villa, and authentic Sri Lankan hospitality.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <ScrollEffects />
        {children}
      </body>
    </html>
  );
}

