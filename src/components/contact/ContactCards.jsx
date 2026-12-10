import React from 'react';
import { BookOpen, MessageCircle, Phone, User } from 'lucide-react';
import Button from '../ui/Button';
import { people } from '../../data/contacts';

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

const PersonCard = ({ person }) => (
  <li className="flex flex-col rounded-[28px] border border-card bg-white p-7 sm:p-8">
    <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-gold-100 text-navy">
      <User size={24} aria-hidden="true" />
    </span>
    <p className="mt-6 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">{person.role}</p>
    <h2 className="mt-2 font-serif text-[28px] font-semibold leading-tight text-navy">{person.name}</h2>
    <p className="mt-2 select-all text-[17px] text-muted">{person.phone}</p>
    <div className="mt-auto flex flex-wrap gap-3 pt-6">
      <Button href={person.call} variant="navy" aria-label={`Call ${person.name}`}>
        <Phone size={20} aria-hidden="true" />
        Call
      </Button>
      <Button href={person.whatsapp} variant="outline" aria-label={`Message ${person.name} on WhatsApp`} {...newTab}>
        <MessageCircle size={20} aria-hidden="true" />
        WhatsApp
      </Button>
    </div>
  </li>
);

const ContactCards = () => {
  const { pastor, elder, librarian } = people;

  return (
    <section aria-label="Call or message us" className="relative -mt-[72px]">
      <ul className="container-kasa grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-[22px]">
        <PersonCard person={pastor} />
        <PersonCard person={elder} />
        <li className="flex flex-col rounded-[28px] bg-navy p-7 text-cream sm:p-8">
          <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-navy-700 text-gold">
            <BookOpen size={24} aria-hidden="true" />
          </span>
          <p className="mt-6 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold">{librarian.role}</p>
          <h2 className="mt-2 font-serif text-[28px] font-semibold leading-tight">{librarian.name}</h2>
          <p className="mt-2 select-all text-[17px] text-muted-onNavy">{librarian.phone}</p>
          <div className="mt-auto pt-6">
            <Button href={librarian.whatsapp} className="w-full" {...newTab}>
              <MessageCircle size={20} aria-hidden="true" />
              Message on WhatsApp
            </Button>
          </div>
        </li>
      </ul>
    </section>
  );
};

export default ContactCards;
