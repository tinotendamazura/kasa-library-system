import React from 'react';
import { Link } from 'react-router-dom';

/* ── Icons ── */
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-kasa-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);
const PeopleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-kasa-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const LeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-kasa-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 22c1.25-1.25 2.3-2.5 2.5-4.5C5 13 10 8 22 2c-6 2-11 6-11 11 0 1.5-.5 3-1.5 4L7 22" /><path d="M22 2L11 13" />
  </svg>
);
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const PinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);

/* ───────────────────────────────────────────────────────
   HERO — left-aligned, left-dark gradient
─────────────────────────────────────────────────────── */
const Hero = () => (
  <section className="relative h-[88vh] min-h-[500px] max-h-[780px] overflow-hidden">
    <img
      src="/3.jpg"
      alt="KASA students gathered in a campus community setting"
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
    <div
      className="absolute inset-0"
      style={{ background: 'linear-gradient(to right, rgba(20,20,20,0.85) 0%, rgba(20,20,20,0.52) 50%, rgba(20,20,20,0.08) 100%)' }}
      aria-hidden="true"
    />
    {/* LEFT-aligned content — pl-4 so it hugs the left */}
    <div className="relative z-10 h-full flex flex-col justify-center w-full px-4 sm:px-8 lg:px-14">
      <div className="max-w-lg">
        <p className="text-xs font-semibold tracking-[0.28em] uppercase text-kasa-gold mb-4">
          Kakinada Adventist Students&rsquo; Association
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-4">
          A Campus Family<br />in Christ
        </h1>
        <p className="text-sm md:text-base text-white/80 leading-relaxed mb-6">
          A student-driven community on mission to love Jesus, serve our
          campuses, and create a spiritual home for every student.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/about" className="inline-flex items-center gap-2 bg-white text-kasa-charcoal text-sm font-semibold px-5 py-2.5 rounded hover:bg-kasa-goldSoft transition-colors duration-150">
            Learn About KASA <span aria-hidden="true">→</span>
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-2 border border-white/70 text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-white/10 transition-colors duration-150">
            Upcoming Events
          </Link>
        </div>
      </div>
    </div>
  </section>
);

/* ───────────────────────────────────────────────────────
   ABOUT — photo LEFT, text RIGHT, left-hugging container
─────────────────────────────────────────────────────── */
const AboutSection = () => (
  <section className="bg-white py-12 md:py-16">
    {/* left-biased: pl-4/8/14 matches Hero, pr still generous */}
    <div className="w-full px-4 sm:px-8 lg:px-14">
      <div className="grid md:grid-cols-[1.6fr_1fr] gap-14 md:gap-20 items-center max-w-6xl">
        <div>
          <img
            src="/sdaa.jpg"
            alt="KASA campus community"
            className="w-full h-64 md:h-[400px] object-cover rounded-xl"
            onError={(e) => { e.target.src = '/pcm.jpg'; }}
          />
        </div>
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-kasa-muted">
            About KASA
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-kasa-charcoal leading-snug">
            Who We Are
          </h2>
          <p className="text-kasa-muted leading-relaxed text-sm md:text-base">
            KASA is the Kakinada Adventist Students&rsquo; Association — a
            community of Seventh-day Adventist students at Aditya University
            committed to spiritual growth, fellowship, and service.
          </p>
          <Link to="/about" className="inline-flex items-center gap-2 bg-kasa-green text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-kasa-greenHover transition-colors duration-150">
            Our Story <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  </section>
);

/* ───────────────────────────────────────────────────────
   MINISTRIES — darker background, centered, with icons
─────────────────────────────────────────────────────── */
const ministries = [
  { icon: <BookIcon />, label: 'Worship & Spiritual Growth', description: 'Bible studies, prayer sessions, and inspiring worship experiences.' },
  { icon: <PeopleIcon />, label: 'Fellowship & Community', description: 'A supportive family where students belong, grow, and encourage one another.' },
  { icon: <LeafIcon />, label: 'Service & Outreach', description: 'Using our time and talents to serve our campus and surrounding community.' },
];

const MinistriesSection = () => (
  /* Noticeably darker than the cream — warm mid-grey */
  <section className="py-12 md:py-16" style={{ backgroundColor: '#c8c0b0' }}>
    <div className="w-full px-4 sm:px-8 lg:px-14">
      <div className="text-center mb-10">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-kasa-charcoal/60 mb-2">
          Our Focus
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-kasa-charcoal">
          Ministries &amp; Activities
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {ministries.map((m) => (
          <div key={m.label} className="flex flex-col items-center text-center space-y-3">
            <div className="mb-1">{m.icon}</div>
            <h3 className="font-serif text-lg font-semibold text-kasa-charcoal">{m.label}</h3>
            <p className="text-sm text-kasa-charcoal/70 leading-relaxed max-w-xs">{m.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ───────────────────────────────────────────────────────
   EVENTS — 2-col: heading left, cards right; left-hugging
─────────────────────────────────────────────────────── */
const events = [
  { id: 1, month: 'SAT', day: 'Weekly', title: 'Sabbath Worship', time: '2:00 PM – 5:00 PM', venue: 'KASA Meeting Venue', image: '/photo_6316325626335399663_y.jpg' },
  { id: 2, month: 'SAT', day: 'Weekly', title: 'Prayer & Bible Study', time: '7:00 PM – 8:00 PM', venue: 'Hostel Block / Online', image: '/photo_6316325626335399665_y.jpg' },
];

const EventCard = ({ e }) => (
  <article className="bg-white rounded-xl overflow-hidden border border-kasa-border shadow-sm hover:shadow-card transition-shadow duration-200">
    <div className="relative">
      <img src={e.image} alt={e.title} className="w-full h-36 object-cover" onError={(evt) => { evt.target.src = '/1.jpg'; }} />
      <div className="absolute top-2.5 left-2.5 bg-white rounded-lg shadow px-2 py-1 text-center min-w-[42px]">
        <p className="text-[9px] font-bold tracking-widest uppercase text-kasa-green">{e.month}</p>
        <p className="text-base font-bold leading-none text-kasa-charcoal">{e.day}</p>
      </div>
    </div>
    <div className="p-3.5 space-y-1.5">
      <h3 className="font-serif font-semibold text-kasa-charcoal text-sm">{e.title}</h3>
      <div className="flex items-center gap-1.5 text-xs text-kasa-muted"><ClockIcon /><span>{e.time}</span></div>
      <div className="flex items-center gap-1.5 text-xs text-kasa-muted"><PinIcon /><span>{e.venue}</span></div>
    </div>
  </article>
);

const EventsSection = () => (
  <section className="bg-white py-12 md:py-16">
    <div className="w-full px-4 sm:px-8 lg:px-14">
      <div className="grid md:grid-cols-[1fr_1.6fr] gap-8 md:gap-10 items-start max-w-5xl">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-kasa-muted">Upcoming Events</p>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-kasa-charcoal leading-snug">
            What&rsquo;s Happening at KASA
          </h2>
          <p className="text-sm text-kasa-muted leading-relaxed">
            Join our next gatherings, ministry programmes, and campus activities.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-kasa-green text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-kasa-greenHover transition-colors duration-150">
            View All Events <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {events.map((e) => <EventCard key={e.id} e={e} />)}
        </div>
      </div>
    </div>
  </section>
);

/* ── FOOTER ── */
const Footer = () => (
  <footer className="bg-kasa-charcoal text-white">
    <div className="w-full px-4 sm:px-8 lg:px-14 py-12">
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
        <div className="sm:col-span-2 md:col-span-1 space-y-3">
          <div className="flex items-center gap-3">
            <img src="/kasa.jpg" alt="KASA Logo" className="h-10 w-auto rounded-full" />
            <span className="font-bold tracking-[0.3em] uppercase text-sm">KASA</span>
          </div>
          <p className="text-sm text-white/60 leading-relaxed max-w-xs">
            Kakinada Adventist Students&rsquo; Association — a campus ministry rooted in Christ, serving students across Kakinada.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-kasa-gold mb-3">Navigate</p>
          <ul className="space-y-2 text-sm text-white/70">
            {[['/', 'Home'], ['/about', 'About KASA'], ['/library', 'Library'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-white transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-kasa-gold mb-3">Connect</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li><a href="https://www.facebook.com/share/17funy15zb/?mibextid=wwXIfr" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Facebook</a></li>
            <li><a href="https://www.instagram.com/kasa_pcm?igsh=MXQ2M3czOTM5Y2lzNw%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
            <li><a href="https://maps.app.goo.gl/7QbHyqAzohuXLgsW7" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Find us on Maps</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-kasa-gold mb-3">Sabbath Service</p>
          <p className="text-sm text-white/70 leading-relaxed">Every Saturday<br />2:00 pm – 5:00 pm<br />Kakinada, Andhra Pradesh</p>
          <Link to="/contact" className="inline-block mt-3 text-sm font-semibold text-kasa-gold hover:text-white transition-colors">Get in touch →</Link>
        </div>
      </div>
      <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
        <p>© {new Date().getFullYear()} KASA — Kakinada Adventist Students&rsquo; Association</p>
        <img src="/aiaasa.png" alt="AIAASA" className="h-7 w-auto opacity-50" />
      </div>
    </div>
  </footer>
);

const KasaHome = () => (
  <main>
    <Hero />
    <AboutSection />
    <MinistriesSection />
    <EventsSection />
    <Footer />
  </main>
);

export default KasaHome;
