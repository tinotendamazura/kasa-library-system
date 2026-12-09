import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MapPin, Users } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const cards = [
  {
    icon: BookOpen,
    tile: 'bg-gold-100',
    title: 'Grow in the Word',
    text: 'Access devotionals, books, and study guides curated for students.',
    to: '/library',
    link: 'Browse the library',
  },
  {
    icon: MapPin,
    tile: 'bg-sky-tile',
    title: 'Serve our campuses',
    text: 'Reaching students, serving campuses, and representing Jesus in hostels, classrooms, and beyond.',
    to: '/about',
    link: 'Read our story',
  },
  {
    icon: Users,
    tile: 'bg-mint',
    title: 'Belong to a family',
    text: 'Join our Prayer Band, Sabbath services, and volunteering. Find your people and grow together.',
    to: '/contact',
    link: 'Connect with us',
  },
];

const OurHeart = () => (
  <section id="about" className="section-pad bg-sky-section">
    <div className="container-kasa">
      <SectionHeading centered eyebrow="Our heart" title="A campus family on mission together">
        <p>
          KASA exists to help students follow Jesus, grow in community, and live out the gospel on
          every campus and hostel in Kakinada.
        </p>
      </SectionHeading>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <li key={card.title} className="card-lift flex flex-col items-start rounded-[28px] bg-white p-8">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.tile}`}>
                <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-serif text-[26px] font-semibold leading-tight">{card.title}</h3>
              <p className="mt-3 text-base leading-[1.6] text-muted">{card.text}</p>
              <Link
                to={card.to}
                className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-4 font-semibold text-navy transition-colors duration-150 hover:text-gold-700"
              >
                {card.link}
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default OurHeart;
