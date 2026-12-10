import React from 'react';

// Always says the status in words, so it does not rely on colour
const AvailabilityBadge = ({ book }) => {
  const available = book.copiesAvailable > 0;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-semibold ${
        available ? 'bg-tint-green text-available' : 'bg-loan text-loan-text'
      }`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${available ? 'bg-available-dot' : 'bg-loan-dot'}`} />
      {available ? 'Available' : 'On loan'} · {book.copiesAvailable} of {book.copiesTotal}
    </span>
  );
};

export default AvailabilityBadge;
