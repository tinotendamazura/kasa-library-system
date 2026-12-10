import React from 'react';
import { ArrowRight } from 'lucide-react';
import MediaThumb from './MediaThumb';
import { albumList } from '../../services/galleryService';

const AlbumCards = ({ byAlbum, onSelect }) => {
  // The cover is the newest photo in the album, or a video frame if it has no photos
  const cards = albumList
    .map((album) => {
      const items = byAlbum[album.slug] || [];
      return { ...album, cover: items.find((item) => !item.isVideo) || items[0] };
    })
    .filter((album) => album.cover);

  if (!cards.length) return null;

  return (
    <section aria-labelledby="more-albums" className="container-kasa pb-16 lg:pb-[100px]">
      <h2 id="more-albums" className="font-serif text-[40px] font-semibold leading-tight">More albums</h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((album) => (
          <li key={album.slug}>
            <button
              type="button"
              onClick={() => onSelect(album.slug)}
              className="card-lift block w-full overflow-hidden rounded-card border border-card bg-white text-left"
            >
              <span className="relative block aspect-[4/3] bg-gold-100">
                <MediaThumb
                  item={album.cover}
                  alt=""
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </span>
              <span className="flex items-center justify-between gap-3 px-5 py-4">
                <span className="font-serif text-[22px] font-semibold">{album.name}</span>
                <ArrowRight size={22} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-gold-800" />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AlbumCards;
