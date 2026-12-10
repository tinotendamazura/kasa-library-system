import React from 'react';
import { Award, Church, Globe, Tag } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { identity } from '../../data/aboutContent';

const icons = { name: Tag, network: Globe, recognition: Award, church: Church };

const Identity = () => (
  <section id="identity" className="section-pad">
    <div className="container-kasa grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <SectionHeading eyebrow={identity.eyebrow} title={identity.title}>
        <p>{identity.paragraph}</p>
      </SectionHeading>

      <ul className="grid gap-5 sm:grid-cols-2">
        {identity.facts.map((fact) => {
          const Icon = icons[fact.icon];
          return (
            <li key={fact.title} className="rounded-card border border-card bg-white p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-100 text-navy">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-[22px] font-semibold leading-tight text-navy">{fact.title}</h3>
              <p className="mt-2 text-base leading-[1.6] text-muted">{fact.text}</p>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Identity;
