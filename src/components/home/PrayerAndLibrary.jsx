import React from 'react';
import Button from '../ui/Button';
import PrayerForm from './PrayerForm';
import { libraryCategories } from '../../data/homeContent';

const heading = 'font-serif text-[clamp(34px,3.8vw,48px)] font-medium leading-[1.1]';

const PrayerAndLibrary = () => (
  <section aria-label="Prayer and library" className="pb-16 lg:pb-[100px]">
    <div className="container-kasa grid gap-6 lg:grid-cols-2">
      <div id="pray" className="rounded-panel bg-navy p-7 text-cream sm:p-10 lg:p-12">
        <h2 className={heading}>How can we pray for you?</h2>
        <p className="mt-4 text-base leading-[1.6] text-muted-onNavy lg:text-lg">
          Whatever you are carrying, you do not have to carry it alone. Our prayer band would be
          honoured to pray with you.
        </p>
        <PrayerForm />
      </div>

      <div id="library" className="flex flex-col items-start rounded-panel bg-gold-100 p-7 sm:p-10 lg:p-12">
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">
          KASA Library · open 24/7
        </p>
        <h2 className={heading}>Build your faith, one resource at a time</h2>
        <p className="mt-4 text-base leading-[1.6] text-muted lg:text-lg">
          Discover content that helps you grow in Scripture and everyday faith, curated for students.
        </p>
        <ul className="mt-7 flex flex-wrap gap-3">
          {libraryCategories.map((category) => (
            <li key={category} className="rounded-full bg-cream px-4 py-2 text-sm font-semibold">
              {category}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-9">
          <Button to="/library" variant="navy">Open library</Button>
        </div>
      </div>
    </div>
  </section>
);

export default PrayerAndLibrary;
