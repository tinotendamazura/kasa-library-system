import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const field = 'min-h-[48px] w-full rounded-full border border-card bg-cream text-base text-navy';
const label = 'mb-1.5 block text-[13px] font-semibold';

const Select = ({ id, title, value, onChange, children }) => (
  <div className="min-w-[180px] flex-1">
    <label htmlFor={id} className={label}>{title}</label>
    <div className="relative">
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={`${field} appearance-none truncate pl-4 pr-11`}>
        {children}
      </select>
      <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
    </div>
  </div>
);

const SearchPanel = ({ filters, authors, onChange }) => {
  const [term, setTerm] = useState(filters.q);
  const sent = useRef(filters.q);
  const change = useRef(onChange);

  useEffect(() => {
    change.current = onChange;
  });

  // Follow the address bar, for example after Back or "Clear filters"
  useEffect(() => {
    if (filters.q !== sent.current) {
      sent.current = filters.q;
      setTerm(filters.q);
    }
  }, [filters.q]);

  // Wait for a pause in typing before searching
  useEffect(() => {
    if (term === sent.current) return undefined;
    const timer = setTimeout(() => {
      sent.current = term;
      change.current({ q: term }, { replace: true });
    }, 250);
    return () => clearTimeout(timer);
  }, [term]);

  return (
    <div className="container-kasa relative z-10 -mt-11">
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-wrap items-end gap-4 rounded-card bg-white p-5 shadow-lift"
      >
        <div className="min-w-[220px] flex-[2]">
          <label htmlFor="library-search" className={label}>Search the library</label>
          <div className="relative">
            <Search size={18} strokeWidth={1.75} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id="library-search"
              type="search"
              placeholder="Title, author or topic"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              className={`${field} pl-11 pr-4`}
            />
          </div>
        </div>

        <Select id="library-author" title="Publisher or author" value={filters.by} onChange={(by) => onChange({ by })}>
          <option value="">Everyone</option>
          {authors.map((author) => (
            <option key={author} value={author}>{author}</option>
          ))}
        </Select>

        <Select id="library-sort" title="Sort by" value={filters.sort} onChange={(sort) => onChange({ sort })}>
          <option value="newest">Newest added</option>
          <option value="title">Title A to Z</option>
          <option value="available">Available first</option>
        </Select>

        <label className="flex min-h-[48px] cursor-pointer items-center gap-2.5 text-sm font-semibold">
          <input
            type="checkbox"
            checked={filters.available}
            onChange={(event) => onChange({ available: event.target.checked })}
            className="h-5 w-5 accent-navy"
          />
          Available now
        </label>
      </form>
    </div>
  );
};

export default SearchPanel;
