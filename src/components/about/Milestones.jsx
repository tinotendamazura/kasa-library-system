import React from 'react';
import { milestones } from '../../data/aboutContent';

const Milestones = () => {
  if (milestones.length === 0) return null;

  return (
    <section className="pb-16 lg:pb-[100px]">
      <ol className="container-kasa space-y-6">
        {milestones.map((item) => (
          <li
            key={item.date}
            className="relative overflow-hidden rounded-[36px] bg-navy p-8 text-cream sm:p-12 lg:p-16"
          >
            <div
              className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-navy-700"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-16">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-300">Milestone</p>
                <time dateTime={item.date} className="mt-3 block font-serif font-semibold">
                  <span className="block text-[96px] leading-none text-gold">{item.day}</span>{' '}
                  <span className="mt-1 block text-[32px] leading-tight">{item.monthYear}</span>
                </time>
              </div>
              <div>
                <h2 className="font-serif text-[clamp(30px,3.4vw,44px)] font-semibold leading-[1.15]">{item.title}</h2>
                <p className="mt-5 max-w-2xl text-base leading-[1.6] text-muted-onNavy lg:text-lg">{item.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Milestones;
