import React, { useState } from 'react';
import { Download, Expand, Play, Video } from 'lucide-react';
import MediaThumb from './MediaThumb';
import { altText } from '../../services/galleryService';
import { formatDate } from '../../services/galleryNames';

const MediaTile = ({ item, onOpen, onDownload }) => {
  const [measured, setMeasured] = useState(null);
  const alt = altText(item);
  const date = formatDate(item.date);
  // Reserve the shape before the image loads so the layout does not jump
  const ratio = item.width ? `${item.width} / ${item.height}` : measured || '4 / 5';
  const ViewIcon = item.isVideo ? Play : Expand;

  return (
    <article className="media-tile overflow-hidden rounded-[22px] border border-card bg-white">
      <div className="relative bg-gold-100" style={{ aspectRatio: ratio }}>
        <MediaThumb
          item={item}
          alt={alt}
          sizes="(min-width: 1100px) 290px, (min-width: 768px) 32vw, (min-width: 480px) 48vw, 94vw"
          className="absolute inset-0 h-full w-full object-cover"
          onLoad={(width, height) => width && setMeasured(`${width} / ${height}`)}
        />

        {item.isVideo && (
          <>
            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-cream">
              <Video size={16} strokeWidth={1.75} aria-hidden="true" />
              Video
            </span>
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-navy">
              <Play size={22} strokeWidth={1.75} />
            </span>
          </>
        )}

        <button
          type="button"
          data-media-key={item.key}
          onClick={() => onOpen(item)}
          aria-label={`${item.isVideo ? 'Play' : 'View'} ${alt}`}
          className="absolute inset-0 h-full w-full rounded-t-[21px] focus-visible:-outline-offset-4"
        />

        <div className="tile-overlay absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy/55">
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-cream px-5 text-sm font-semibold text-navy"
          >
            <ViewIcon size={18} strokeWidth={1.75} aria-hidden="true" />
            {item.isVideo ? 'Play video' : 'View'}
          </button>
          <button
            type="button"
            onClick={() => onDownload(item)}
            className="flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-navy"
          >
            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
            Download
          </button>
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-3 px-4 py-3">
        <p className="min-w-0 truncate text-sm font-semibold">{item.caption || item.albumName}</p>
        {date && <p className="shrink-0 text-[13px] text-muted">{date}</p>}
      </div>
    </article>
  );
};

export default MediaTile;
