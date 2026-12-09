import React from 'react';

const ValueItem = ({ numeral, title, text }) => (
  <li className="border-t border-rule py-6">
    <p aria-hidden="true" className="font-serif text-xl italic text-gold-700">{numeral}.</p>
    <h3 className="mt-2 font-serif text-[26px] font-semibold leading-tight">{title}</h3>
    <p className="mt-2 text-base leading-[1.6] text-muted">{text}</p>
  </li>
);

export default ValueItem;
