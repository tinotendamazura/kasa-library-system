import React from 'react';
import { hero } from '../../data/aboutContent';

const AboutHero = () => (
  <section className="relative overflow-hidden bg-navy text-cream">
    <div
      className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-navy-700 lg:h-[560px] lg:w-[560px]"
      aria-hidden="true"
    />

    <div className="container-kasa section-pad relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div>
        <p className="mb-4 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-300">{hero.eyebrow}</p>
        <h1 className="font-serif text-[clamp(44px,5.4vw,74px)] font-semibold leading-[1.05]">{hero.title}</h1>
        <p className="mt-6 max-w-xl font-serif text-[22px] font-medium italic leading-[1.35] text-gold sm:text-[26px]">
          {hero.tagline}
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {hero.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-navy-line bg-navy px-4 py-2 text-sm text-muted-onNavy">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-[440px] rounded-[240px_240px_28px_28px] border-2 border-gold p-3">
        <img
          src="/images/church-800.webp"
          srcSet="/images/church-480.webp 480w, /images/church-800.webp 800w"
          sizes="(min-width: 480px) 412px, calc(100vw - 60px)"
          width="800"
          height="1000"
          alt={hero.imageAlt}
          className="aspect-[4/5] h-auto w-full rounded-[230px_230px_18px_18px] object-cover"
        />
      </div>
    </div>
  </section>
);

export default AboutHero;
