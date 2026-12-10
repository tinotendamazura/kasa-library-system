import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import { membership } from '../../data/aboutContent';

const Membership = () => (
  <section id="membership" className="pb-16 lg:pb-[100px]">
    <div className="container-kasa">
      <div className="grid items-center gap-10 rounded-panel bg-gold-100 p-8 sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16 lg:p-16">
        <SectionHeading eyebrow={membership.eyebrow} title={membership.title}>
          <p>{membership.text}</p>
        </SectionHeading>

        <div>
          <h3 className="mb-4 font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">
            {membership.countsLabel}
          </h3>
          <dl className="grid grid-cols-2 gap-4">
            {membership.counts.map((count) => (
              <div key={count.label} className="flex flex-col rounded-card bg-white p-6 text-center">
                <dt className="order-2 mt-1 text-sm font-semibold text-muted">{count.label}</dt>
                <dd className="font-serif text-[48px] font-semibold leading-none text-navy">{count.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);

export default Membership;
