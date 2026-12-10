import React from 'react';
import { HandHeart } from 'lucide-react';
import Button from '../ui/Button';

const Hero = () => (
  <section className="relative overflow-hidden bg-navy text-cream">
    <div aria-hidden="true" className="absolute -right-40 -top-32 h-[640px] w-[640px] rounded-full bg-navy-700" />
    <div aria-hidden="true" className="absolute -bottom-52 right-40 h-[440px] w-[440px] rounded-full bg-navy-600" />

    <div className="container-kasa section-pad relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
      <div>
        <p className="inline-block rounded-full border border-gold px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold">
          Seventh-day Adventist student church
        </p>
        <h1 className="mt-6 font-serif text-[clamp(48px,6.4vw,88px)] font-semibold leading-none tracking-[-1.5px]">
          Welcome to <em className="font-medium text-gold">KASA Church</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-[1.6] text-muted-onNavy lg:text-[19px]">
          A student-driven community on mission to love Jesus, serve our campuses, and create a
          spiritual home for every student in Kakinada.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button to="/#sabbath">Plan your Sabbath visit</Button>
          <Button to="/#pray" variant="cream">
            <HandHeart size={20} strokeWidth={1.75} aria-hidden="true" />
            Send a prayer request
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[620px] px-3.5 pb-10 pt-3.5">
        {/* Flat elliptical arch so the people at both edges of the group stay in frame */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3.5 rounded-[50%_50%_28px_28px/32%_32%_28px_28px] border-2 border-gold"
          />
          <img
            src="/images/hero-group-800.webp"
            srcSet="/images/hero-group-480.webp 480w, /images/hero-group-800.webp 800w, /images/hero-group-1280.webp 1280w"
            sizes="(min-width: 1024px) 590px, 92vw"
            width="1280"
            height="960"
            alt="A large group of KASA students and church members gathered together in the church sanctuary"
            fetchPriority="high"
            className="relative aspect-[4/3] w-full rounded-[50%_50%_18px_18px/30%_30%_18px_18px] object-cover"
          />
        </div>
        <div className="absolute bottom-0 left-0 rounded-2xl bg-cream px-5 py-3.5 text-navy shadow-lift">
          <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">Every Sabbath</p>
          <p className="font-serif text-xl font-semibold">You&rsquo;re welcome here</p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
