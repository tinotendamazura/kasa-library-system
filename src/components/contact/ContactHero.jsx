import React from 'react';

const ContactHero = () => (
  <section className="relative overflow-hidden bg-navy text-cream">
    <div
      className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-navy-700 lg:h-[560px] lg:w-[560px]"
      aria-hidden="true"
    />
    <div className="container-kasa relative pb-[calc(72px+56px)] pt-16 lg:pb-[calc(72px+120px)] lg:pt-[100px]">
      <p className="mb-4 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-300">Contact</p>
      <h1 className="max-w-4xl font-serif text-[clamp(44px,5.6vw,76px)] font-semibold leading-[1.05]">
        We&rsquo;d love to <em className="font-medium text-gold">hear from you</em>
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-[1.6] text-muted-onNavy lg:text-lg">
        Questions about Sabbath, the library or joining KASA? Call or message us, or simply come by this Sabbath.
      </p>
    </div>
  </section>
);

export default ContactHero;
