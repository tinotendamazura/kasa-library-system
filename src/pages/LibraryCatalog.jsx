import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookX } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LibraryHero from '../components/library/LibraryHero';
import SearchPanel from '../components/library/SearchPanel';
import BookCard from '../components/library/BookCard';
import HowBorrowingWorks from '../components/library/HowBorrowingWorks';
import { useBooks } from '../components/library/useBooks';
import { usePageMeta } from '../components/library/usePageMeta';
import SiteFooter from '../components/layout/SiteFooter';
import Button from '../components/ui/Button';
import Pill from '../components/ui/Pill';
import { filterBooks, listAuthors, listCategories } from '../services/libraryService';

const PAGE_SIZE = 12;

const LibraryCatalog = () => {
  const { isLibrarian } = useAuth();
  const { books, loading, failed } = useBooks();
  const [params, setParams] = useSearchParams();

  usePageMeta('Library | KASA Church', 'Borrow spiritual and academic books from the KASA Church library through WhatsApp.');

  const filters = {
    q: params.get('q') || '',
    category: params.get('category') || '',
    by: params.get('by') || '',
    sort: ['title', 'available'].includes(params.get('sort')) ? params.get('sort') : 'newest',
    available: params.get('available') === '1',
  };

  const update = (changes, options) => {
    const next = { ...filters, ...changes };
    const query = {};
    if (next.q) query.q = next.q;
    if (next.category) query.category = next.category;
    if (next.by) query.by = next.by;
    if (next.sort !== 'newest') query.sort = next.sort;
    if (next.available) query.available = '1';
    setParams(query, options);
  };

  const categories = listCategories(books);
  const results = filterBooks(books, filters);
  const selected = categories.find((category) => category.slug === filters.category);

  // The number shown goes back to one page whenever the filters change
  const filterKey = params.toString();
  const [paging, setPaging] = useState({ key: filterKey, count: PAGE_SIZE });
  const count = paging.key === filterKey ? paging.count : PAGE_SIZE;

  const search = filterKey ? `?${filterKey}` : '';

  return (
    <>
      <main>
        <LibraryHero isLibrarian={isLibrarian} />
        <SearchPanel filters={filters} authors={listAuthors(books)} onChange={update} />

        <section aria-labelledby="results-title" className="container-kasa py-10 lg:py-14">
          {categories.length > 0 && (
            <div role="group" aria-label="Categories" className="flex flex-wrap gap-2">
              <Pill active={!filters.category} onClick={() => update({ category: '' })}>All titles</Pill>
              {categories.map((category) => (
                <Pill
                  key={category.slug}
                  active={filters.category === category.slug}
                  onClick={() => update({ category: category.slug })}
                >
                  {category.name}
                </Pill>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 id="results-title" className="font-serif text-4xl font-semibold leading-tight">
              {selected ? selected.name : 'All titles'}
            </h2>
            {!loading && !failed && (
              <p aria-live="polite" className="text-base text-muted">
                Showing {results.length} of {books.length} titles
              </p>
            )}
          </div>

          {loading && <p role="status" className="py-20 text-center text-muted">Loading the library</p>}
          {!loading && failed && (
            <p role="alert" className="py-20 text-center text-muted">
              The library could not be loaded. Please check your connection and refresh the page.
            </p>
          )}
          {!loading && !failed && books.length === 0 && (
            <p className="py-20 text-center text-muted">The library catalogue is currently empty.</p>
          )}
          {!loading && books.length > 0 && results.length === 0 && (
            <div className="mt-8 flex flex-col items-center rounded-card border border-card bg-white px-6 py-16 text-center">
              <BookX size={22} strokeWidth={1.75} aria-hidden="true" className="text-gold-800" />
              <p className="mb-6 mt-3 font-serif text-2xl font-semibold">No titles match your search</p>
              <Button variant="navy" onClick={() => setParams({})}>Clear filters</Button>
            </div>
          )}

          {!loading && (
            <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[22px]">
              {results.slice(0, count).map((book) => (
                <BookCard key={book.id} book={book} search={search} />
              ))}
            </ul>
          )}

          {!loading && results.length > count && (
            <div className="mt-10 flex justify-center">
              <Button variant="navy" onClick={() => setPaging({ key: filterKey, count: count + PAGE_SIZE })}>
                Show more titles
              </Button>
            </div>
          )}
        </section>

        <HowBorrowingWorks />
      </main>
      <SiteFooter />
    </>
  );
};

export default LibraryCatalog;
