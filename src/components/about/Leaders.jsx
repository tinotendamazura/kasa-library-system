import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import { leadersSection } from '../../data/aboutContent';
import { leaders, leadershipTerm } from '../../data/leaders';

const photoProps = (leader) =>
  leader.thumb
    ? {
        src: `/images/leaders/${leader.thumb}-320.webp`,
        srcSet: `/images/leaders/${leader.thumb}-320.webp 320w, /images/leaders/${leader.thumb}-560.webp 560w`,
        sizes: '(min-width: 1024px) 270px, (min-width: 640px) 30vw, 45vw',
      }
    : { src: leader.photo };

const Leaders = () => {
  if (leaders.length === 0) return null;

  return (
    <section id="leaders" className="section-pad">
      <div className="container-kasa">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={leadersSection.eyebrow} title={leadersSection.title} />
          {leadershipTerm && <p className="text-base font-semibold text-muted">{leadershipTerm}</p>}
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
          {leaders.map((leader) => (
            <li key={leader.name} className="text-center">
              <img
                {...photoProps(leader)}
                alt={leader.name}
                width="560"
                height="560"
                loading="lazy"
                className="aspect-square h-auto w-full rounded-[999px_999px_24px_24px] bg-sky-tile object-cover object-top"
              />
              <h3 className="mt-4 font-serif text-[20px] font-semibold leading-snug text-navy sm:text-[22px]">
                {leader.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-gold-800">{leader.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Leaders;
