import React, { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ChevronLeft, Share2 } from 'lucide-react';
import BookCover from '../components/library/BookCover';
import AvailabilityBadge from '../components/library/AvailabilityBadge';
import BorrowButton from '../components/library/BorrowButton';
import { useBooks } from '../components/library/useBooks';
import { usePageMeta } from '../components/library/usePageMeta';
import { bookMeta } from '../data/seo';
import SiteFooter from '../components/layout/SiteFooter';
import Button from '../components/ui/Button';
import { libraryConfig } from '../data/libraryConfig';
import { relatedBooks } from '../services/libraryService';
import { slugify } from '../services/galleryNames';

const ShareButton = ({ title }) => {
  const [note, setNote] = useState('');

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNote('Link copied');
    } catch {
      setNote('The link could not be copied. Copy it from the address bar.');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-[1.5px] border-navy px-6 py-3 text-base font-semibold transition-colors duration-150 hover:bg-white"
      >
        <Share2 size={20} strokeWidth={1.75} aria-hidden="true" />
        Share
      </button>
      <span role="status" className="self-center text-sm text-muted">{note}</span>
    </>
  );
};

const Details = ({ book, related, search }) => {
  const rows = [
    ['Category', book.category],
    ['Publisher or author', book.author],
    ['Language', book.language],
    ['Copies', book.copiesTotal > 0 ? `${book.copiesAvailable} of ${book.copiesTotal} available` : ''],
    ['Loan period', `${libraryConfig.loanPeriodDays} days`],
  ].filter(([, value]) => value);

  return (
    <>
      <div className="container-kasa grid items-start gap-10 py-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-16">
        <div className={`relative aspect-[4/5] w-full max-w-[520px] justify-self-center rounded-[28px] ${book.tint}`}>
          <BookCover book={book} alt={`Cover of ${book.title}`} sizes="(min-width: 560px) 520px, 90vw" padding="p-7" eager />
        </div>

        <div>
          {book.author && (
            <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">{book.author}</p>
          )}
          <h1 className="mt-2 break-words font-serif text-[clamp(36px,4.4vw,56px)] font-semibold leading-[1.1]">
            {book.title}
          </h1>
          <div className="mt-5">
            <AvailabilityBadge book={book} />
          </div>
          {book.description && (
            <p className="mt-6 whitespace-pre-line text-base leading-[1.7] text-muted lg:text-lg">{book.description}</p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BorrowButton book={book} />
            <ShareButton title={book.title} />
          </div>
          {book.copiesAvailable > 0 && (
            <p className="mt-3 text-sm text-muted">Opens WhatsApp with a message to our librarian, title already filled in.</p>
          )}

          <dl className="mt-10 border-t border-rule">
            {rows.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-6 border-b border-rule py-4">
                <dt className="text-sm font-semibold">{term}</dt>
                <dd className="text-right text-sm text-muted">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="more-like-this" className="container-kasa pb-16 lg:pb-[100px]">
          <h2 id="more-like-this" className="font-serif text-4xl font-semibold">More like this</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-[22px]">
            {related.map((other) => (
              <li key={other.id} className="media-tile overflow-hidden rounded-[22px] border border-card bg-white">
                <Link to={`/library/${other.id}`} state={{ search }} className="block h-full focus-visible:-outline-offset-4">
                  <span className={`relative block aspect-[4/3] ${other.tint}`}>
                    <BookCover book={other} alt={`Cover of ${other.title}`} sizes="(min-width: 1024px) 270px, 45vw" padding="p-3" />
                  </span>
                  <span className="block p-4">
                    {other.author && (
                      <span className="block text-xs font-semibold uppercase tracking-[1.2px] text-gold-800">{other.author}</span>
                    )}
                    <span className="mt-1 line-clamp-3 break-words font-serif text-lg font-semibold leading-snug">{other.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
};

const BookDetails = () => {
  const { bookId } = useParams();
  const location = useLocation();
  const { books, loading, failed } = useBooks();
  const book = books.find((entry) => entry.id === bookId);
  const search = location.state?.search || '';

  const meta = book ? bookMeta(book) : null;
  // A link to a book that is no longer in the library is kept out of search results
  usePageMeta(meta ? meta.title : !loading && !failed ? 'Title not found | KASA Library' : null, meta?.description, {
    noindex: !loading && !failed && !book,
  });

  return (
    <>
      <main>
        <nav aria-label="Breadcrumb" className="border-t border-navy-600 bg-navy text-cream">
          <ol className="container-kasa flex items-center gap-2 text-sm">
            <li>
              <Link to={`/library${search}`} className="inline-flex min-h-[48px] items-center gap-1 font-semibold hover:text-gold">
                <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                Library
              </Link>
            </li>
            {book?.category && (
              <li className="flex shrink-0 items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link to={`/library?category=${slugify(book.category)}`} className="inline-flex min-h-[48px] items-center hover:text-gold">
                  {book.category}
                </Link>
              </li>
            )}
            {book && (
              <li className="flex min-w-0 items-center gap-2 text-muted-soft">
                <span aria-hidden="true">/</span>
                <span aria-current="page" className="truncate">{book.title}</span>
              </li>
            )}
          </ol>
        </nav>

        {loading && <p role="status" className="py-32 text-center text-muted">Loading this title</p>}
        {!loading && !book && (
          <div className="container-kasa py-24 text-center">
            <h1 className="font-serif text-4xl font-semibold">
              {failed ? 'This title could not be loaded' : 'This title is not in the library'}
            </h1>
            <p className="mb-8 mt-4 text-muted">
              {failed ? 'Please check your connection and refresh the page.' : 'It may have been removed from the catalogue.'}
            </p>
            <Button to="/library" variant="navy">Back to the library</Button>
          </div>
        )}
        {!loading && book && <Details key={book.id} book={book} related={relatedBooks(books, book)} search={search} />}
      </main>
      <SiteFooter />
    </>
  );
};

export default BookDetails;
