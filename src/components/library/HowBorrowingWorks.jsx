import React from 'react';
import { libraryConfig } from '../../data/libraryConfig';

const { pickupPoint, loanPeriodDays } = libraryConfig;

const steps = [
  { title: 'Find a title', text: 'Search or browse, and check that it is available.' },
  { title: 'Request on WhatsApp', text: 'Tapping Borrow opens a message to our librarian with the title filled in.' },
  {
    title: 'Collect and return',
    text: pickupPoint
      ? `Pick it up at ${pickupPoint} and return it within ${loanPeriodDays} days.`
      : `Collect your book and return it within ${loanPeriodDays} days.`,
  },
];

const HowBorrowingWorks = () => (
  <section aria-labelledby="how-borrowing" className="container-kasa pb-16 lg:pb-[100px]">
    <div className="rounded-panel bg-gold-100 p-7 sm:p-12">
      <h2 id="how-borrowing" className="font-serif text-4xl font-semibold leading-tight">How borrowing works</h2>
      <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-serif text-xl font-semibold text-gold">
              {index + 1}
            </span>
            <h3 className="mt-4 font-serif text-[22px] font-semibold">{step.title}</h3>
            <p className="mt-2 text-base leading-[1.6] text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowBorrowingWorks;
