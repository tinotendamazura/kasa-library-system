import React from 'react';

const GatheringCard = ({ name, when, note, featured = false }) => (
  <li
    className={`card-lift rounded-card border p-7 ${
      featured ? 'border-navy bg-navy text-cream' : 'border-card bg-white text-navy'
    }`}
  >
    <p className={`text-[13px] font-semibold uppercase tracking-[1.5px] ${featured ? 'text-gold' : 'text-gold-800'}`}>
      {when}
    </p>
    <h3 className="mt-3 font-serif text-[26px] font-semibold leading-tight">{name}</h3>
    <p className={`mt-3 text-base leading-[1.6] ${featured ? 'text-muted-onNavy' : 'text-muted'}`}>{note}</p>
  </li>
);

export default GatheringCard;
