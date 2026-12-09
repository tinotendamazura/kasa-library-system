import React from 'react';
import { BookOpen } from 'lucide-react';
import { verse } from '../../data/homeContent';

const Scripture = () => (
  <section aria-label="Scripture" className="section-pad">
    <figure className="mx-auto max-w-[900px] px-5 text-center">
      <BookOpen size={28} strokeWidth={1.75} aria-hidden="true" className="mx-auto text-gold" />
      <blockquote className="mt-6 font-serif text-[clamp(26px,3.2vw,40px)] italic leading-[1.35]">
        <p>&ldquo;{verse.text}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">
        {verse.reference}
      </figcaption>
    </figure>
  </section>
);

export default Scripture;
