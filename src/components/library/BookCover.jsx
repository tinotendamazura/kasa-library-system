import React from 'react';
import { BookOpen } from 'lucide-react';

// The whole cover, never cropped, centred inside the parent box
const BookCover = ({ book, sizes, alt, padding = 'p-[18px]', eager = false }) => {
  if (!book.imageUrl) {
    return (
      <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className="absolute inset-0 flex items-center justify-center text-navy/50">
        <BookOpen size={22} strokeWidth={1.75} aria-hidden="true" />
      </span>
    );
  }

  const small = book.cover && ((width) => `/book-covers/${book.cover.id}-${width}.webp`);

  return (
    <img
      src={small ? small(320) : book.imageUrl}
      srcSet={small ? `${small(320)} ${book.cover.widths[0]}w, ${small(720)} ${book.cover.widths[1]}w` : undefined}
      sizes={small ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`absolute inset-0 h-full w-full object-contain ${padding}`}
    />
  );
};

export default BookCover;
