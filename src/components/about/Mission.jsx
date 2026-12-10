import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import { mission } from '../../data/aboutContent';

const numerals = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii'];

const Mission = () => (
  <section id="mission" className="pb-16 lg:pb-[100px]">
    <div className="container-kasa">
      <SectionHeading eyebrow={mission.eyebrow} title={mission.title} centered />

      <ol className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
        {mission.objectives.map((objective, index) => {
          const first = index === 0;
          return (
            <li
              key={objective}
              className={`rounded-card border p-8 ${first ? 'border-navy bg-navy' : 'border-card bg-white'}`}
            >
              <span
                className={`block font-serif text-[34px] font-medium italic leading-none ${first ? 'text-gold' : 'text-gold-600'}`}
                aria-hidden="true"
              >
                {numerals[index] || index + 1}.
              </span>
              <p className={`mt-4 text-[17px] leading-[1.6] ${first ? 'text-cream' : 'text-navy'}`}>{objective}</p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

export default Mission;
