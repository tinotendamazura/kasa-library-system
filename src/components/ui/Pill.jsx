import React from 'react';

// A filter button that shows whether it is selected
const Pill = ({ active, onClick, children }) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={`min-h-[44px] rounded-full border-[1.5px] px-5 text-sm font-semibold transition-colors duration-150 ${
      active ? 'border-navy bg-navy text-cream' : 'border-card bg-white text-navy hover:border-navy'
    }`}
  >
    {children}
  </button>
);

export default Pill;
