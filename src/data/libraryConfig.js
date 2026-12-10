import { people } from './contacts';

// Borrowing details shown on the Library pages
export const libraryConfig = {
  whatsappNumber: people.librarian.whatsappNumber, // set in contacts.js
  // Keep in step with LOAN_PERIOD_DAYS in components/admin/LoanManagement.jsx
  loanPeriodDays: 20,
  // Where borrowers collect books. Left empty, it is not mentioned.
  pickupPoint: 'the church foyer',
};

export const borrowLink = (title) =>
  `https://wa.me/${libraryConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello KASA Librarian, I would like to borrow the book: ${title}`,
  )}`;
