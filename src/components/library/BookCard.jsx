import React from 'react';
import { Link } from 'react-router-dom';
import BookCover from './BookCover';
import AvailabilityBadge from './AvailabilityBadge';
import BorrowButton from './BorrowButton';

// "search" is passed on so the details page can link back to the same filters
const BookCard = ({ book, search }) => {
  const link = { to: `/library/${book.id}`, state: { search } };

  return (
    <li className="media-tile flex flex-col overflow-hidden rounded-[22px] border border-card bg-white">
      <Link {...link} className={`relative block aspect-[4/5] focus-visible:-outline-offset-4 ${book.tint}`}>
        <BookCover book={book} alt={`Cover of ${book.title}`} sizes="(min-width: 640px) 260px, 90vw" />
        {book.category && (
          <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-navy">
            {book.category}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col items-start p-[18px]">
        {book.author && (
          <p className="text-xs font-semibold uppercase tracking-[1.2px] text-gold-800">{book.author}</p>
        )}
        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug">
          <Link {...link} className="line-clamp-3 break-words hover:text-gold-700">
            {book.title}
          </Link>
        </h3>
        {book.description && <p className="mt-2 line-clamp-3 text-sm leading-[1.6] text-muted">{book.description}</p>}
        <div className="mt-auto w-full pt-4">
          <AvailabilityBadge book={book} />
          <BorrowButton book={book} className="mt-3 w-full !px-4 text-[15px]" />
        </div>
      </div>
    </li>
  );
};

export default BookCard;
