import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Home, Waves, Wifi, Car, Sparkles, Coffee } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GallerySection from '@/components/GallerySection';
import FaqSection from '@/components/FaqSection';
import { BITE_MENU, RESORT_INFO, ROOM_OPTIONS } from '@/data/resortData';

export default function HomePage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24" id="start">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/fb/f03.jpg"
            alt="Rocky Life Eco Resort A-Frame Villa and Natural Rock Pool at Night"
            className="hero-bg-img h-full w-full object-cover object-center scale-105 saturate-110 contrast-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,29,38,0.68) 0%, rgba(11,29,38,0.40) 45%, rgba(11,29,38,0.94) 88%, #0b1d26 100%), radial-gradient(circle at 25% 40%, rgba(19,52,36,0.45), transparent 60%)',
            }}
          />
        </div>

        {/* Left Social Rail (Desktop Only) */}
        <div className="hidden xl:flex absolute left-7 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-4" aria-label="Direct Channels">
          <span className="[writing-mode:vertical-rl] text-[11px] uppercase tracking-[0.22em] text-[#f5f3ee]/70">
            Connect
          </span>
          <a href={RESORT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" title="WhatsApp" className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-[11px] font-bold text-white transition-colors hover:border-brand-gold hover:text-brand-gold">
            WA
          </a>
          <a href={RESORT_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" title="Facebook" className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-[11px] font-bold text-white transition-colors hover:border-brand-gold hover:text-brand-gold">
            FB
          </a>
          <a href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`} title="Call" className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-[11px] font-bold text-white transition-colors hover:border-brand-gold hover:text-brand-gold">
            TEL
          </a>
        </div>

        {/* Right Chapter Rail (Desktop Only) */}
        <nav className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 z-10 flex-col items-end gap-3.5 border-r-2 border-white/20 pr-4" aria-label="Chapter Navigation">
          <a href="#start" className="text-xs font-semibold text-[#f5f3ee]/75 hover:text-brand-gold transition-colors">Start</a>
          <a href="#chapter-01" className="text-xs font-semibold text-[#f5f3ee]/75 hover:text-brand-gold transition-colors">01</a>
          <a href="#chapter-02" className="text-xs font-semibold text-[#f5f3ee]/75 hover:text-brand-gold transition-colors">02</a>
          <a href="#chapter-03" className="text-xs font-semibold text-[#f5f3ee]/75 hover:text-brand-gold transition-colors">03</a>
          <a href="#rooms" className="text-xs font-semibold text-[#f5f3ee]/75 hover:text-brand-gold transition-colors">Rates</a>
        </nav>

        <div className="hero-content-parallax relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="hero-stagger-1 inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-7 sm:before:w-10 before:bg-brand-gold">
              {RESORT_INFO.tagline}
            </span>
            <h1 className="hero-stagger-2 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.6rem] font-semibold leading-[1.08] tracking-tight text-white mt-4 mb-5 drop-shadow-lg">
              Where Ancient Granite Meets Lush Jungle Serenity.
            </h1>
            <p className="hero-stagger-3 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-[#f5f3ee]/85 mb-8">
              Tucked away in Millagaskanda, Elpitiya — just 6 km from town yet worlds apart. Discover a handcrafted A-frame timber villa, a natural spring-fed rock pool, and a one-of-a-kind Sky Perch suite 70 feet above the forest floor.
            </p>
            <div className="hero-stagger-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <Link
                href="/booking"
                className="btn-shimmer inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-[#d4b05c] px-7 py-3.5 text-sm font-bold text-abyss shadow-xl shadow-brand-gold/25 transition-all hover:-translate-y-0.5"
              >
                Check Dates &amp; Reserve &rarr;
              </Link>
              <a
                href="#rooms"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-brand-gold hover:text-brand-gold"
              >
                Explore Suites &amp; Rates
              </a>
            </div>

            <div className="hero-stagger-5 mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-white/15 pt-6">
              <div>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-brand-gold">Location</span>
                <span className="text-xs sm:text-sm font-semibold text-white">Millagaskanda, Elpitiya</span>
              </div>
              <div>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-brand-gold">Accommodations</span>
                <span className="text-xs sm:text-sm font-semibold text-white">5 Bedrooms + 70ft Sky Perch</span>
              </div>
              <div>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-brand-gold">Direct Concierge</span>
                <span className="text-xs sm:text-sm font-semibold text-white">{RESORT_INFO.phone} (24/7)</span>
              </div>
              <div>
                <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-brand-gold">Rates From</span>
                <span className="text-xs sm:text-sm font-semibold text-white">LKR 8,000 / Night</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story Chapters (01, 02, 03) */}
      <section className="bg-gradient-to-b from-abyss to-forest-dark py-16 sm:py-24 overflow-hidden" id="story">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 flex flex-col gap-20 sm:gap-28">
          {/* Chapter 01 */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center" id="chapter-01">
            <div className="lg:col-span-6 relative pt-6 sm:pt-8 lg:pl-8" data-reveal="left">
              <span className="pointer-events-none select-none absolute -top-3 left-0 font-sans text-6xl sm:text-8xl font-extrabold leading-none text-white/[0.06]">
                01
              </span>
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 before:bg-brand-gold">
                The Rock Sanctuary
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3 mb-4 leading-[1.1]">
                Sleep 70 Feet Above the Canopy on Natural Granite.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#f5f3ee]/75 mb-6">
                Our signature <strong className="text-white">Sky Perch</strong> is a one-of-a-kind elevated sanctuary anchored atop a towering natural rock formation roughly 70 feet above the jungle floor. Designed for open-sky views and peaceful stargazing, it lets you fall asleep to the breeze of Southern Sri Lanka&apos;s hills.
              </p>
              <Link href="/booking" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:gap-3.5 transition-all">
                Reserve Your Elevated Stay &rarr;
              </Link>
            </div>
            <div className="lg:col-span-6 relative" data-reveal="right">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl aspect-[4/3.6] sm:aspect-[4/4.2]">
                <img src="/images/fb/f23.jpg" alt="Sky Perch staircase climbing the natural granite boulder" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="animate-float-slow mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 rounded-xl sm:rounded-2xl border border-brand-gold/35 bg-abyss/92 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm text-[#f5f3ee] backdrop-blur-md shadow-xl">
                <strong className="text-brand-gold">70 ft</strong> Natural Boulder Deck &bull; Open-Sky Stargazing
              </div>
            </div>
          </article>

          {/* Chapter 02 */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center" id="chapter-02">
            <div className="lg:col-span-6 lg:order-2 relative pt-6 sm:pt-8 lg:pl-8" data-reveal="right">
              <span className="pointer-events-none select-none absolute -top-3 left-0 font-sans text-6xl sm:text-8xl font-extrabold leading-none text-white/[0.06]">
                02
              </span>
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 before:bg-brand-gold">
                Stone &amp; Jungle Springs
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3 mb-4 leading-[1.1]">
                Natural Rock Waterfall &amp; Spring-Fed Swimming Pool.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#f5f3ee]/75 mb-6">
                At the heart of the estate lies our stone-rimmed natural swimming pool, fed by cascading water down sculpted granite boulders. Surrounded by spice and herbal gardens, sun terraces, and lush greenery, it is an idyllic retreat for families, couples, and nature lovers.
              </p>
              <a href="#gallery" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:gap-3.5 transition-all">
                View Pool &amp; Grounds Gallery &rarr;
              </a>
            </div>
            <div className="lg:col-span-6 lg:order-1 relative" data-reveal="left">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl aspect-[4/3.6] sm:aspect-[4/4.2]">
                <img src="/images/fb/f24.jpg" alt="Natural rock waterfall flowing into the stone-rimmed swimming pool" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="animate-float-slow mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 rounded-xl sm:rounded-2xl border border-brand-gold/35 bg-abyss/92 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm text-[#f5f3ee] backdrop-blur-md shadow-xl">
                <strong className="text-brand-gold">Natural Pool</strong> &bull; Mountain &amp; Garden Views
              </div>
            </div>
          </article>

          {/* Chapter 03 */}
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center" id="chapter-03">
            <div className="lg:col-span-6 relative pt-6 sm:pt-8 lg:pl-8" data-reveal="left">
              <span className="pointer-events-none select-none absolute -top-3 left-0 font-sans text-6xl sm:text-8xl font-extrabold leading-none text-white/[0.06]">
                03
              </span>
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 before:bg-brand-gold">
                Timber, Fire &amp; Flavour
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3 mb-4 leading-[1.1]">
                A-Frame Craftsmanship &amp; Stone BBQ Evenings.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#f5f3ee]/75 mb-6">
                The main A-frame timber villa houses spacious air-conditioned rooms with private baths, bidets, flat-screen TVs, and electric kettles. Outdoors, gather around the circular brick-and-stone BBQ fire pit or unwind in the bamboo-lantern pavilion with freshly prepared Sri Lankan dishes.
              </p>
              <a href="#dining" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:gap-3.5 transition-all">
                See Official Bite Menu &rarr;
              </a>
            </div>
            <div className="lg:col-span-6 relative" data-reveal="right">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl aspect-[4/3.6] sm:aspect-[4/4.2]">
                <img src="/images/fb/f06.jpg" alt="Main A-frame villa, stone BBQ fire pit, and swimming pool" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              <div className="animate-float-slow mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 rounded-xl sm:rounded-2xl border border-brand-gold/35 bg-abyss/92 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm text-[#f5f3ee] backdrop-blur-md shadow-xl">
                <strong className="text-brand-gold">Breakfast Included</strong> &bull; Dedicated BBQ Fire Pit
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Organic Wave Divider */}
      <svg className="block w-full h-12 sm:h-[76px] bg-forest-dark" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#f4f1ea" d="M0,48 C180,82 320,10 540,42 C760,74 920,12 1140,38 C1290,56 1380,30 1440,20 L1440,76 L0,76 Z" />
      </svg>

      {/* Warm Parchment Section */}
      <section className="bg-parchment text-[#162620] py-12 sm:py-20" id="highlights">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14" data-reveal="up">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-moss before:h-0.5 before:w-8 sm:before:w-10 before:bg-brand-moss">
              At a Glance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#162620] mt-3 mb-3 leading-tight">
              Crafted for Effortless Eco-Luxury
            </h2>
            <p className="text-sm sm:text-base text-[#4c5d56]">
              Every comfort of a modern boutique stay, grounded in the peaceful rhythm of Millagaskanda village life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-16 sm:mb-20">
            {[
              { icon: Home, title: '5 Bedrooms & Entire Villa', desc: 'Book individual rooms (2–6 guests), the Upper Villa Suite (up to 6 guests), or the Entire Villa (up to 12 guests).' },
              { icon: Waves, title: 'Natural Rock Pool', desc: 'Refresh in our stone-rimmed swimming pool fed by natural spring water alongside a dedicated BBQ deck.' },
              { icon: Wifi, title: 'Free WiFi & Air Conditioning', desc: 'High-speed WiFi across all areas, climate-controlled bedrooms, flat-screen TV, hairdryer, and electric kettle.' },
              { icon: Car, title: 'Free Private Parking', desc: 'Spacious on-site private parking available free of charge with no advance reservation required.' },
              { icon: Sparkles, title: 'Private Bath & Bidet', desc: 'Every room includes a private bathroom with bath, shower, bidet, fresh towels, linens, and complimentary toiletries.' },
              { icon: Coffee, title: 'Breakfast Included', desc: 'Every room and villa rate includes a wholesome breakfast, plus our freshly cooked 1kg Bite Menu on request.' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-reveal="scale"
                  style={{ '--reveal-delay': `${idx * 70}ms` } as CSSProperties}
                  className="rounded-2xl border border-brand-forest/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-moss/15 text-brand-forest">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-brand-forest mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#4c5d56]">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Collage & Journey */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-reveal="left">
              <div className="sm:row-span-2 overflow-hidden rounded-2xl shadow-lg aspect-[4/3] sm:aspect-auto sm:min-h-[380px]">
                <img src="/images/cover.jpg" alt="Millagaskanda Estate Spice and Herbal Garden stone steps" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center rounded-2xl bg-brand-forest p-6 text-[#f5f3ee] shadow-lg">
                <blockquote className="font-serif text-2xl italic leading-snug text-brand-gold mb-2">
                  &ldquo;Collect moments, not things.&rdquo;
                </blockquote>
                <span className="text-xs uppercase tracking-[0.14em] text-[#f5f3ee]/70">
                  Stone &amp; Jungle Springs &bull; Elpitiya
                </span>
              </div>
              <div className="overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
                <img src="/images/fb/f04.jpg" alt="A-frame timber loft bedroom" className="h-full w-full object-cover" />
              </div>
            </div>

            <div data-reveal="right">
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-moss before:h-0.5 before:w-8 before:bg-brand-moss">
                Explore Southern Sri Lanka
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#162620] mt-2.5 mb-6 leading-tight">
                Your Gateway to Forest, River &amp; Coast
              </h2>
              <div className="relative flex flex-col gap-4 border-l-2 border-dashed border-brand-moss/45 pl-6 ml-2">
                {[
                  { dist: '6 km • 10 mins', title: 'Elpitiya Town & Public Ground', desc: 'Convenient access to local markets, transport links, and Southern Province village life.' },
                  { dist: '12 km • 20 mins', title: 'Polhunnawa Forest', desc: 'Lush tropical rainforest trails, birdwatching, and serene biodiversity near the estate.' },
                  { dist: '20–25 km • 30 mins', title: 'Madu Ganga River Safari (Balapitiya)', desc: 'Explore mangrove islands, cinnamon gardens, and historic river shrines by boat.' },
                  { dist: '35–45 km • 45–55 mins', title: 'Kande Viharaya, Galle Fort & Koggala Airport', desc: 'UNESCO-listed Galle Dutch Fort (40–45 km), Kande Viharaya Temple (35–40 km), and Koggala Airport (45 km).' },
                ].map((stop) => (
                  <div key={stop.title} className="relative rounded-2xl border border-brand-forest/10 bg-white p-4 sm:p-5 shadow-sm">
                    <span className="absolute -left-[32px] top-6 h-3.5 w-3.5 rounded-full border-[3px] border-parchment bg-brand-moss" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-moss">{stop.dist}</span>
                    <h4 className="font-serif text-xl font-semibold text-brand-forest mt-0.5 mb-1">{stop.title}</h4>
                    <p className="text-xs sm:text-sm text-[#4c5d56]">{stop.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <svg className="block w-full h-12 sm:h-[76px] bg-parchment" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#0b1d26" d="M0,24 C240,72 480,4 720,44 C960,84 1200,14 1440,42 L1440,76 L0,76 Z" />
      </svg>

      {/* Suites & Official Rates */}
      <section className="bg-abyss py-16 sm:py-24" id="rooms">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14" data-reveal="up">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 sm:before:w-10 before:bg-brand-gold">
              Suites &amp; Official Rates
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-3 mb-3 leading-tight">
              Accommodations for Every Escape
            </h2>
            <p className="text-sm sm:text-base text-[#f5f3ee]/70">
              Transparent official rates in Sri Lankan Rupees (LKR) — every stay includes freshly prepared breakfast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOM_OPTIONS.map((room, idx) => (
              <article
                key={room.id}
                data-reveal="scale"
                style={{ '--reveal-delay': `${(idx % 3) * 80}ms` } as CSSProperties}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-forest-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold/40 hover:shadow-2xl"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 right-3.5 rounded-full border border-brand-gold/45 bg-abyss/90 px-3.5 py-1.5 text-xs font-bold text-brand-gold backdrop-blur-md">
                    LKR {room.rate.toLocaleString()} / night
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-olive mb-1.5">
                    {room.badge}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-white mb-2">{room.name}</h3>
                  <p className="text-sm leading-relaxed text-[#f5f3ee]/75 mb-4">{room.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {room.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#f5f3ee]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-xs font-semibold text-brand-gold">&#10003; Breakfast Included</span>
                    <Link
                      href={`/booking?room=${room.id}`}
                      className="btn-shimmer inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-[#d4b05c] px-4 py-2 text-xs font-bold text-abyss shadow-md transition-transform hover:-translate-y-0.5"
                    >
                      Reserve Dates
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bite Menu */}
          <div
            id="dining"
            data-reveal="up"
            className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-8 items-center rounded-3xl border border-brand-gold/25 bg-gradient-to-br from-brand-forest/75 to-abyss/95 p-6 sm:p-9"
          >
            <div>
              <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-gold before:h-0.5 before:w-8 before:bg-brand-gold">
                Estate Kitchen &amp; BBQ
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-2.5 mb-3">
                Authentic Bite Menu (1kg Portions)
              </h3>
              <p className="text-sm leading-relaxed text-[#f5f3ee]/75">
                Freshly prepared Sri Lankan devilled dishes, curries, and snacks served at the pavilion or beside the stone BBQ fire pit.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {BITE_MENU.map((b) => (
                <div key={b.item} className="flex items-center justify-between border-b border-dashed border-white/15 py-2 text-sm">
                  <span className="text-[#f5f3ee]">{b.item}</span>
                  <span className="font-semibold text-brand-gold">{b.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 30-Photo Gallery */}
      <GallerySection />

      {/* Map, House Rules & FAQ */}
      <section className="bg-parchment text-[#162620] py-16 sm:py-24" id="location">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-14" data-reveal="up">
            <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-brand-moss before:h-0.5 before:w-8 sm:before:w-10 before:bg-brand-moss">
              Location &amp; Guidelines
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#162620] mt-3 mb-3 leading-tight">
              Find Us in Millagaskanda, Elpitiya
            </h2>
            <p className="text-sm sm:text-base text-[#4c5d56]">{RESORT_INFO.address}.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mb-16 sm:mb-20">
            <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border border-brand-forest/15 bg-white shadow-xl" data-reveal="left">
              <iframe
                className="h-64 sm:h-80 lg:h-96 w-full border-0"
                title="Rocky Life Eco Resort Google Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${RESORT_INFO.coordinates.lat},${RESORT_INFO.coordinates.lng}&z=15&output=embed`}
              />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 sm:p-6">
                <div>
                  <strong className="block text-sm sm:text-base text-brand-forest">
                    Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}
                  </strong>
                  <span className="text-xs sm:text-sm text-[#4c5d56]">
                    6 km from Elpitiya Center &bull; 45 km from Koggala Airport
                  </span>
                </div>
                <a
                  href={RESORT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-brand-forest px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1b4732]"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>

            <aside className="lg:col-span-5 rounded-3xl bg-brand-forest p-6 sm:p-8 text-[#f5f3ee] shadow-xl" data-reveal="right">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-brand-gold mb-5">
                House Rules &amp; Stay Policy
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  ['Check-in', RESORT_INFO.checkInWindow],
                  ['Check-out', RESORT_INFO.checkOutWindow],
                  ['Children', 'All ages welcome (18+ adult rate)'],
                  ['Cribs & Extra Beds', 'Not available at property'],
                  ['Pets', 'Not allowed'],
                  ['Smoking', 'Smoke-free property'],
                  ['Parties / Events', 'Not permitted'],
                  ['Parking', 'Free private on-site parking'],
                  ['Languages Spoken', 'English'],
                ].map(([label, val]) => (
                  <li key={label} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4 border-b border-white/10 pb-2.5 text-xs sm:text-sm">
                    <span className="text-[#f5f3ee]/70">{label}</span>
                    <strong className="text-white sm:text-right">{val}</strong>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <FaqSection />
        </div>
      </section>

      {/* Direct Concierge CTA (No Inquiry Form) */}
      <section className="border-t border-white/10 bg-gradient-to-br from-forest-dark to-abyss py-16 sm:py-20 text-center" data-reveal="up">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl rounded-3xl border border-brand-gold/25 bg-white/[0.04] px-6 py-7 sm:px-8 sm:py-8 mb-8">
            <div className="text-brand-gold tracking-[4px] mb-2">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p className="font-serif text-xl sm:text-2xl italic text-white">
              &ldquo;Highly recommended! Had a really great experience here. The villa is beautiful, clean, and comfortable.&rdquo;
            </p>
            <span className="mt-3 block text-[11px] uppercase tracking-[0.16em] text-brand-gold">
              Verified 5-Star Guest Review &bull; Facebook
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-3">
            Ready for Stone &amp; Jungle Springs?
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#f5f3ee]/70 mb-8">
            Choose your check-in and check-out dates on our dedicated booking calendar or connect directly with our resort host anytime.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/booking"
              className="btn-shimmer inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brand-gold to-[#d4b05c] px-7 py-3.5 text-sm font-bold text-abyss shadow-xl transition-transform hover:-translate-y-0.5"
            >
              Open Booking Calendars &rarr;
            </Link>
            <a
              href={RESORT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#1e8e5a] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#187549] hover:-translate-y-0.5"
            >
              WhatsApp {RESORT_INFO.phone}
            </a>
            <a
              href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-brand-gold hover:text-brand-gold"
            >
              Call {RESORT_INFO.phone}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
