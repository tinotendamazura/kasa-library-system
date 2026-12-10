import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { FacebookIcon, InstagramIcon } from '../ui/SocialIcons';
import { social } from '../../data/contacts';

const cards = [
  { ...social.facebook, Icon: FacebookIcon, colours: 'bg-sky-label text-white', label: 'text-white' },
  { ...social.instagram, Icon: InstagramIcon, colours: 'bg-gold text-navy', label: 'text-navy' },
];

const FollowOnline = () => (
  <section className="pb-16 lg:pb-[100px]">
    <div className="container-kasa">
      <SectionHeading eyebrow="Stay connected" title="Follow KASA online" />
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {cards.map((card) => (
          <li key={card.network} className="min-w-0">
            <a
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`KASA on ${card.network} (opens in a new tab)`}
              className={`card-lift relative flex h-full flex-col items-start gap-5 rounded-[28px] p-7 sm:flex-row sm:p-9 ${card.colours}`}
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cream text-navy">
                <card.Icon size={28} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-[13px] font-semibold uppercase tracking-[1.5px] ${card.label}`}>{card.network}</span>
                <span className="mt-1 block break-words font-serif text-[30px] font-semibold leading-tight">{card.handle}</span>
                <span className="mt-2 block text-base leading-[1.5]">{card.line}</span>
              </span>
              <ArrowUpRight size={28} className="absolute right-7 top-7 shrink-0 sm:static" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default FollowOnline;
