import { people } from './contacts';

// Borrowing details shown on the Library pages
export const libraryConfig = {
  whatsappNumber: people.librarian.whatsappNumber, // set in contacts.js
  // Keep in step with LOAN_PERIOD_DAYS in components/admin/LoanManagement.jsx
  loanPeriodDays: 20,
  // Add the pickup place here once decided, for example 'the church foyer'. Left empty, it is not mentioned.
  pickupPoint: '',
};

export const borrowLink = (title) =>
  `https://wa.me/${libraryConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello KASA Librarian, I would like to borrow the book: ${title}`,
  )}`;
