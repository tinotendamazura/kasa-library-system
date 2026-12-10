import React from 'react';
import { Link } from 'react-router-dom';

const LibraryHero = ({ isLibrarian }) => (
  <section className="relative overflow-hidden bg-navy text-cream">
    <div aria-hidden="true" className="absolute -right-32 -top-48 h-[520px] w-[520px] rounded-full bg-navy-700" />
    <div className="container-kasa relative pb-[88px] pt-14 lg:pt-20">
      <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-300">KASA Library · open 24/7</p>
      <h1 className="mt-3 max-w-4xl font-serif text-[clamp(44px,5.6vw,76px)] font-semibold leading-[1.05]">
        Build your faith, <em className="font-medium text-gold">one resource</em> at a time
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-[1.6] text-muted-soft lg:text-lg">
        Explore our curated collection of spiritual and academic materials. Borrow any available title
        through WhatsApp, free for every student.
      </p>
      {isLibrarian && (
        <Link
          to="/admin"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-cream/60 px-5 text-sm font-semibold hover:border-gold hover:text-gold"
        >
          Go to Dashboard
        </Link>
      )}
    </div>
  </section>
);

export default LibraryHero;
