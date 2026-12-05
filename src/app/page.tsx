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

      {/* Hero Section (MNTN / Misty Forest Inspired) */}
      <section className="hero" id="start">
        <div className="hero-bg">
          <img
            src="/images/fb/f03.jpg"
            alt="Rocky Life Eco Resort A-Frame Villa and Natural Rock Pool at Night"
          />
          <div className="hero-overlay" />
        </div>

        {/* Left Social Rail */}
        <div className="hero-rail-left" aria-label="Direct Channels">
          <span className="rail-text">Connect</span>
          <a href={RESORT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rail-icon" title="WhatsApp">
            WA
          </a>
          <a href={RESORT_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="rail-icon" title="Facebook">
            FB
          </a>
          <a href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`} className="rail-icon" title="Call">
            TEL
          </a>
        </div>

        {/* Right Chapter Rail */}
        <nav className="hero-rail-right" aria-label="Chapter Navigation">
          <a href="#start">Start</a>
          <a href="#chapter-01">01</a>
          <a href="#chapter-02">02</a>
          <a href="#chapter-03">03</a>
          <a href="#rooms">Rates</a>
        </nav>

        <div className="container hero-content">
          <span className="eyebrow">{RESORT_INFO.tagline}</span>
          <h1 className="display-title hero-title">Where Ancient Granite Meets Lush Jungle Serenity.</h1>
          <p className="hero-desc">
            Tucked away in Millagaskanda, Elpitiya — just 6 km from town yet worlds apart. Discover a handcrafted A-frame timber villa, a natural spring-fed rock pool, and a one-of-a-kind Sky Perch suite 70 feet above the forest floor.
          </p>
          <div className="hero-cta">
            <Link href="/booking" className="btn btn-primary">
              Check Dates &amp; Reserve &rarr;
            </Link>
            <a href="#rooms" className="btn btn-outline">
              Explore Suites &amp; Rates
            </a>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Location</span>
              <span className="hero-meta-val">Millagaskanda, Elpitiya</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Accommodations</span>
              <span className="hero-meta-val">5 Bedrooms + 70ft Sky Perch</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Direct Concierge</span>
              <span className="hero-meta-val">{RESORT_INFO.phone} (24/7)</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Rates From</span>
              <span className="hero-meta-val">LKR 8,000 / Night (Breakfast Incl.)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Story Chapters (01, 02, 03) */}
      <section className="story-section" id="story">
        <div className="container">
          <article className="story-row" id="chapter-01">
            <div className="story-text" data-reveal="left">
              <span className="story-num">01</span>
              <span className="eyebrow">The Rock Sanctuary</span>
              <h2 className="display-title story-heading">Sleep 70 Feet Above the Canopy on Natural Granite.</h2>
              <p className="story-body">
                Our signature <strong>Sky Perch</strong> is a one-of-a-kind elevated sanctuary anchored atop a towering natural rock formation roughly 70 feet above the jungle floor. Designed for open-sky views and peaceful stargazing, it lets you fall asleep to the breeze of Southern Sri Lanka&apos;s hills.
              </p>
              <Link href="/booking" className="story-link">
                Reserve Your Elevated Stay &rarr;
              </Link>
            </div>
            <div className="story-media" data-reveal="right">
              <div className="story-img-frame">
                <img src="/images/fb/f23.jpg" alt="Sky Perch staircase climbing the natural granite boulder" />
              </div>
              <div className="story-badge">
                <strong>70 ft</strong> Natural Boulder Deck &bull; Open-Sky Stargazing
              </div>
            </div>
          </article>

          <article className="story-row story-row--reverse" id="chapter-02">
            <div className="story-text" data-reveal="right">
              <span className="story-num">02</span>
              <span className="eyebrow">Stone &amp; Jungle Springs</span>
              <h2 className="display-title story-heading">Natural Rock Waterfall &amp; Spring-Fed Swimming Pool.</h2>
              <p className="story-body">
                At the heart of the estate lies our stone-rimmed natural swimming pool, fed by cascading water down sculpted granite boulders. Surrounded by spice and herbal gardens, sun terraces, and lush greenery, it is an idyllic retreat for families, couples, and nature lovers.
              </p>
              <a href="#gallery" className="story-link">
                View Pool &amp; Grounds Gallery &rarr;
              </a>
            </div>
            <div className="story-media" data-reveal="right">
              <div className="story-img-frame">
                <img src="/images/fb/f24.jpg" alt="Natural rock waterfall flowing into the stone-rimmed swimming pool" />
              </div>
              <div className="story-badge">
                <strong>Natural Pool</strong> &bull; Mountain &amp; Garden Views
              </div>
            </div>
          </article>

          <article className="story-row" id="chapter-03">
            <div className="story-text" data-reveal="left">
              <span className="story-num">03</span>
              <span className="eyebrow">Timber, Fire &amp; Flavour</span>
              <h2 className="display-title story-heading">A-Frame Craftsmanship &amp; Stone BBQ Evenings.</h2>
              <p className="story-body">
                The main A-frame timber villa houses spacious air-conditioned rooms with private baths, bidets, flat-screen TVs, and electric kettles. Outdoors, gather around the circular brick-and-stone BBQ fire pit or unwind in the bamboo-lantern pavilion with freshly prepared Sri Lankan dishes.
              </p>
              <a href="#dining" className="story-link">
                See Official Bite Menu &rarr;
              </a>
            </div>
            <div className="story-media" data-reveal="right">
              <div className="story-img-frame">
                <img src="/images/fb/f06.jpg" alt="Main A-frame villa, stone BBQ fire pit, and swimming pool" />
              </div>
              <div className="story-badge">
                <strong>Breakfast Included</strong> &bull; Dedicated BBQ Fire Pit
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Organic Wave Divider */}
      <svg className="organic-divider-top" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#f4f1ea" d="M0,48 C180,82 320,10 540,42 C760,74 920,12 1140,38 C1290,56 1380,30 1440,20 L1440,76 L0,76 Z" />
      </svg>

      {/* Warm Parchment Section */}
      <section className="parchment-section" id="highlights">
        <div className="container">
          <div className="section-header-center" data-reveal="up">
            <span className="eyebrow eyebrow--dark">At a Glance</span>
            <h2 className="display-title">Crafted for Effortless Eco-Luxury</h2>
            <p>Every comfort of a modern boutique stay, grounded in the peaceful rhythm of Millagaskanda village life.</p>
          </div>

          <div className="highlights-grid">
            <div className="highlight-card" data-reveal="scale" style={{ '--reveal-delay': '0ms' } as React.CSSProperties}>
              <div className="highlight-icon"><Home size={22} /></div>
              <h3>5 Bedrooms &amp; Entire Villa</h3>
              <p>Book individual rooms (2–6 guests), the Upper Villa Suite (up to 6 guests), or the Entire Villa (up to 12 guests).</p>
            </div>

            <div className="highlight-card" data-reveal="scale" style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
              <div className="highlight-icon"><Waves size={22} /></div>
              <h3>Natural Rock Pool</h3>
              <p>Refresh in our stone-rimmed swimming pool fed by natural spring water alongside a dedicated BBQ deck.</p>
            </div>

            <div className="highlight-card" data-reveal="scale" style={{ '--reveal-delay': '160ms' } as React.CSSProperties}>
              <div className="highlight-icon"><Wifi size={22} /></div>
              <h3>Free WiFi &amp; Air Conditioning</h3>
              <p>High-speed WiFi across all areas, climate-controlled bedrooms, flat-screen TV, hairdryer, and electric kettle.</p>
            </div>

            <div className="highlight-card" data-reveal="scale" style={{ '--reveal-delay': '240ms' } as React.CSSProperties}>
              <div className="highlight-icon"><Car size={22} /></div>
              <h3>Free Private Parking</h3>
              <p>Spacious on-site private parking available free of charge with no advance reservation required.</p>
            </div>

            <div className="highlight-card" data-reveal="scale" style={{ '--reveal-delay': '320ms' } as React.CSSProperties}>
              <div className="highlight-icon"><Sparkles size={22} /></div>
              <h3>Private Bath &amp; Bidet</h3>
              <p>Every room includes a private bathroom with bath, shower, bidet, fresh towels, linens, and complimentary toiletries.</p>
            </div>

            <div className="highlight-card" data-reveal="scale" style={{ '--reveal-delay': '400ms' } as React.CSSProperties}>
              <div className="highlight-icon"><Coffee size={22} /></div>
              <h3>Breakfast Included</h3>
              <p>Every room and villa rate includes a wholesome breakfast, plus our freshly cooked 1kg Bite Menu on request.</p>
            </div>
          </div>

          <div className="collage-journey">
            <div className="forest-collage" data-reveal="left">
              <div className="collage-tile collage-tile--tall">
                <img src="/images/cover.jpg" alt="Millagaskanda Estate Spice and Herbal Garden stone steps" />
              </div>
              <div className="collage-quote">
                <blockquote>&ldquo;Collect moments, not things.&rdquo;</blockquote>
                <span>Stone &amp; Jungle Springs &bull; Elpitiya</span>
              </div>
              <div className="collage-tile">
                <img src="/images/fb/f04.jpg" alt="A-frame timber loft bedroom" />
              </div>
            </div>

            <div data-reveal="right">
              <span className="eyebrow eyebrow--dark">Explore Southern Sri Lanka</span>
              <h2 className="display-title" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', margin: '10px 0 24px' }}>
                Your Gateway to Forest, River &amp; Coast
              </h2>
              <div className="journey-list">
                <div className="journey-item">
                  <span className="journey-dist">6 km &bull; 10 mins</span>
                  <h4>Elpitiya Town &amp; Public Ground</h4>
                  <p>Convenient access to local markets, transport links, and Southern Province village life.</p>
                </div>
                <div className="journey-item">
                  <span className="journey-dist">12 km &bull; 20 mins</span>
                  <h4>Polhunnawa Forest</h4>
                  <p>Lush tropical rainforest trails, birdwatching, and serene biodiversity near the estate.</p>
                </div>
                <div className="journey-item">
                  <span className="journey-dist">20–25 km &bull; 30 mins</span>
                  <h4>Madu Ganga River Safari (Balapitiya)</h4>
                  <p>Explore mangrove islands, cinnamon gardens, and historic river shrines by boat.</p>
                </div>
                <div className="journey-item">
                  <span className="journey-dist">35–45 km &bull; 45–55 mins</span>
                  <h4>Kande Viharaya, Galle Fort &amp; Koggala Airport</h4>
                  <p>UNESCO-listed Galle Dutch Fort (40–45 km), Kande Viharaya Temple (35–40 km), and Koggala Airport (45 km).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <svg className="organic-divider-bottom" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#0b1d26" d="M0,24 C240,72 480,4 720,44 C960,84 1200,14 1440,42 L1440,76 L0,76 Z" />
      </svg>

      {/* Suites & Official Rates */}
      <section className="rooms-section" id="rooms">
        <div className="container">
          <div className="section-header-center" data-reveal="up">
            <span className="eyebrow">Suites &amp; Official Rates</span>
            <h2 className="display-title">Accommodations for Every Escape</h2>
            <p>Transparent official rates in Sri Lankan Rupees (LKR) — every stay includes freshly prepared breakfast.</p>
          </div>

          <div className="rooms-grid">
            {ROOM_OPTIONS.map((room, idx) => (
              <article
                key={room.id}
                className="room-card"
                data-reveal="scale"
                style={{ '--reveal-delay': `${(idx % 3) * 90}ms` } as React.CSSProperties}
              >
                <div className="room-media">
                  <img src={room.image} alt={room.name} />
                  <span className="room-price-pill">LKR {room.rate.toLocaleString()} / night</span>
                </div>
                <div className="room-body">
                  <span className="room-meta-line">{room.badge}</span>
                  <h3 className="room-title">{room.name}</h3>
                  <p className="room-desc">{room.description}</p>
                  <div className="room-tags">
                    {room.tags.map((tag) => (
                      <span key={tag} className="room-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="room-footer">
                    <span className="room-incl">&#10003; Breakfast Included</span>
                    <Link
                      href={`/booking?room=${room.id}`}
                      className="btn btn-primary"
                      style={{ padding: '10px 20px', fontSize: '0.84rem' }}
                    >
                      Reserve Dates
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="dining-strip" id="dining" data-reveal="up">
            <div>
              <span className="eyebrow">Estate Kitchen &amp; BBQ</span>
              <h3 className="display-title" style={{ fontSize: '2.1rem', margin: '10px 0 12px' }}>
                Authentic Bite Menu (1kg Portions)
              </h3>
              <p style={{ color: 'var(--text-light-muted)', fontSize: '0.94rem' }}>
                Freshly prepared Sri Lankan devilled dishes, curries, and snacks served at the pavilion or beside the stone BBQ fire pit.
              </p>
            </div>
            <div className="bite-grid">
              {BITE_MENU.map((b) => (
                <div key={b.item} className="bite-item">
                  <span>{b.item}</span>
                  <span>{b.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 30-Photo Gallery */}
      <GallerySection />

      {/* Map, House Rules & FAQ */}
      <section className="info-section" id="location">
        <div className="container">
          <div className="section-header-center" data-reveal="up">
            <span className="eyebrow eyebrow--dark">Location &amp; Guidelines</span>
            <h2 className="display-title">Find Us in Millagaskanda, Elpitiya</h2>
            <p>{RESORT_INFO.address}.</p>
          </div>

          <div className="map-rules-grid">
            <div className="map-card" data-reveal="left">
              <iframe
                className="map-frame"
                title="Rocky Life Eco Resort Google Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${RESORT_INFO.coordinates.lat},${RESORT_INFO.coordinates.lng}&z=15&output=embed`}
              />
              <div className="map-details">
                <div>
                  <strong style={{ color: 'var(--brand-forest)', display: 'block' }}>
                    Coordinates: {RESORT_INFO.coordinates.lat}, {RESORT_INFO.coordinates.lng}
                  </strong>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-dark-muted)' }}>
                    6 km from Elpitiya Center &bull; 45 km from Koggala Airport
                  </span>
                </div>
                <a
                  href={RESORT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-forest"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>

            <aside className="rules-card" data-reveal="right">
              <h3>House Rules &amp; Stay Policy</h3>
              <ul className="rules-list">
                <li><span>Check-in</span><strong>{RESORT_INFO.checkInWindow}</strong></li>
                <li><span>Check-out</span><strong>{RESORT_INFO.checkOutWindow}</strong></li>
                <li><span>Children</span><strong>All ages welcome (18+ adult rate)</strong></li>
                <li><span>Cribs &amp; Extra Beds</span><strong>Not available at property</strong></li>
                <li><span>Pets</span><strong>Not allowed</strong></li>
                <li><span>Smoking</span><strong>Smoke-free property</strong></li>
                <li><span>Parties / Events</span><strong>Not permitted</strong></li>
                <li><span>Parking</span><strong>Free private on-site parking</strong></li>
                <li><span>Languages Spoken</span><strong>English</strong></li>
              </ul>
            </aside>
          </div>

          <FaqSection />
        </div>
      </section>

      {/* Direct Concierge CTA (No Inquiry Form) */}
      <section className="concierge-cta" data-reveal="up">
        <div className="container">
          <div className="review-quote">
            <div className="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p>&ldquo;Highly recommended! Had a really great experience here. The villa is beautiful, clean, and comfortable.&rdquo;</p>
            <span
              style={{
                display: 'block',
                marginTop: '10px',
                fontSize: '0.82rem',
                color: 'var(--brand-gold)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              Verified 5-Star Guest Review &bull; Facebook
            </span>
          </div>

          <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '14px' }}>
            Ready for Stone &amp; Jungle Springs?
          </h2>
          <p style={{ color: 'var(--text-light-muted)', maxWidth: '560px', margin: '0 auto 30px' }}>
            Choose your check-in and check-out dates on our dedicated booking calendar or connect directly with our resort host anytime.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px' }}>
            <Link href="/booking" className="btn btn-primary">
              Open Booking Calendars &rarr;
            </Link>
            <a href={RESORT_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              WhatsApp {RESORT_INFO.phone}
            </a>
            <a href={`tel:${RESORT_INFO.phone.replace(/\s+/g, '')}`} className="btn btn-outline">
              Call {RESORT_INFO.phone}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

