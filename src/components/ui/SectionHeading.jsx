import React from 'react';

const SectionHeading = ({ eyebrow, title, children, centered = false, eyebrowClassName = 'text-gold-800' }) => (
  <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
    {eyebrow && (
      <p className={`mb-3 text-[13px] font-semibold uppercase tracking-[1.5px] ${eyebrowClassName}`}>{eyebrow}</p>
    )}
    <h2 className="font-serif text-[clamp(38px,4.6vw,56px)] font-medium leading-[1.08] text-navy">{title}</h2>
    {children && <div className="mt-5 space-y-3 text-base leading-[1.6] text-muted lg:text-lg">{children}</div>}
  </div>
);

export default SectionHeading;
