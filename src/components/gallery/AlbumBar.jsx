import React, { useEffect, useRef } from 'react';
import { albumList } from '../../services/galleryService';

const options = [{ slug: 'all', name: 'All albums' }, ...albumList];

// Phones and tablets: one sideways-scrolling row that stays under the header. Wider screens: wraps.
const AlbumBar = ({ selected, onSelect }) => {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const active = list.querySelector('[aria-pressed="true"]');
    if (active) list.scrollLeft = active.offsetLeft - list.offsetLeft - 16;
  }, [selected]);

  return (
    <div className="sticky top-[80px] z-40 border-b border-card bg-cream lg:static">
      <div className="container-kasa flex items-center gap-3 py-3 lg:items-start">
        <p id="albums-label" className="hidden shrink-0 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800 sm:block lg:pt-3">
          Albums
        </p>
        <div ref={listRef} role="group" aria-label="Albums" className="relative flex gap-2 overflow-x-auto p-1.5 lg:flex-wrap lg:overflow-visible">
          {options.map((album) => (
            <button
              key={album.slug}
              type="button"
              aria-pressed={selected === album.slug}
              onClick={() => onSelect(album.slug)}
              className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border-[1.5px] px-5 text-sm font-semibold transition-colors duration-150 ${
                selected === album.slug ? 'border-navy bg-navy text-cream' : 'border-card bg-white text-navy hover:border-navy'
              }`}
            >
              {album.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlbumBar;
