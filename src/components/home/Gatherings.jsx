import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GatheringCard from './GatheringCard';
import { gatherings } from '../../data/homeContent';

const Gatherings = () => (
  <section id="sabbath" className="pb-16 lg:pb-[100px]">
    <div className="container-kasa">
      <SectionHeading eyebrow="Worship with us" title="Sabbath & gatherings">
        <p>We keep the Sabbath from sunset Friday to sunset Saturday, a day to rest, worship and be together.</p>
        <p className="font-semibold text-navy">First time? Just come, someone will welcome you at the door.</p>
      </SectionHeading>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {gatherings.map((gathering) => (
          <GatheringCard key={gathering.name} {...gathering} />
        ))}
      </ul>
    </div>
  </section>
);

export default Gatherings;
