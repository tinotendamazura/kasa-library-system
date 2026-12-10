import React from 'react';
import { MessageCircle } from 'lucide-react';
import Button from '../ui/Button';
import { borrowLink } from '../../data/libraryConfig';

// Opens WhatsApp only. Stock is changed by the librarian, never by this button.
const BorrowButton = ({ book, className = '' }) => {
  if (book.copiesAvailable <= 0) {
    return (
      <button
        type="button"
        disabled
        className={`inline-flex min-h-[48px] cursor-not-allowed items-center justify-center rounded-full border-[1.5px] border-loan-dot px-6 py-3 text-base font-semibold text-loan-text ${className}`}
      >
        Currently on loan
      </button>
    );
  }

  return (
    <Button href={borrowLink(book.title)} target="_blank" rel="noopener noreferrer" variant="navy" className={className}>
      <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
      Borrow via WhatsApp
    </Button>
  );
};

export default BorrowButton;
