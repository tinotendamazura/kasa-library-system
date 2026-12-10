import React from 'react';
import { BookOpen, CalendarDays, HeartHandshake } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { ministries } from '../../data/aboutContent';

const icons = { sabbath: CalendarDays, prayer: HeartHandshake, study: BookOpen };

const Ministries = () => (
  <section id="ministries" className="section-pad bg-white">
    <div className="container-kasa">
      <SectionHeading eyebrow={ministries.eyebrow} title={ministries.title} centered />

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {ministries.items.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.title} className="rounded-card border border-card bg-cream p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-100 text-navy">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-[22px] font-semibold leading-tight text-navy">{item.title}</h3>
              <p className="mt-3 text-base leading-[1.6] text-muted">
                {item.text}
                {item.bookTitle && (
                  <>
                    <em>{item.bookTitle}</em>.
                  </>
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Ministries;
