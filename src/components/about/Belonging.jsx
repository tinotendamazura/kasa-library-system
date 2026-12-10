import React, { Fragment } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { belonging } from '../../data/aboutContent';

const Belonging = () => (
  <section id="belonging" className="section-pad bg-sky-section">
    <div className="container-kasa">
      <SectionHeading
        eyebrow={belonging.eyebrow}
        eyebrowClassName="text-sky-label"
        title={belonging.title}
        centered
      />

      <div className="mt-12 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        {belonging.links.map((link, index) => (
          <Fragment key={link.label}>
            {index > 0 && (
              <div className="flex shrink-0 justify-center text-gold-600" aria-hidden="true">
                <ArrowDown size={28} className="lg:hidden" />
                <ArrowRight size={28} className="hidden lg:block" />
              </div>
            )}
            <div className="rounded-card bg-white p-8 text-center lg:flex-1 lg:self-stretch">
              <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-sky-label">{link.label}</p>
              <h3 className="mt-3 font-serif text-[22px] font-semibold leading-snug text-navy">{link.name}</h3>
              <p className="mt-3 text-base leading-[1.6] text-muted">{link.text}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  </section>
);

export default Belonging;
