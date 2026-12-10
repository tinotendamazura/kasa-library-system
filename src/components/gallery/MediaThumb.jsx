import React from 'react';
import { thumbSrc } from '../../services/galleryService';
import { useMediaUrl } from './useGallery';

// Shows the prepared thumbnail. A file without one (newly uploaded) falls back to the original.
const MediaThumb = ({ item, alt, sizes, className = '', onLoad }) => {
  const { url } = useMediaUrl(item, !item.thumb);

  if (item.thumb) {
    return (
      <img
        src={thumbSrc(item)}
        srcSet={`${thumbSrc(item, 400)} ${item.widths[0]}w, ${thumbSrc(item, 800)} ${item.widths[1]}w`}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={className}
      />
    );
  }

  if (!url) return <span role="img" aria-label={alt} className={`block bg-gold-100 ${className}`} />;

  if (item.isVideo) {
    return (
      <video
        src={`${url}#t=0.5`}
        preload="metadata"
        muted
        playsInline
        aria-label={alt}
        onLoadedMetadata={(event) => onLoad?.(event.target.videoWidth, event.target.videoHeight)}
        className={className}
      />
    );
  }

  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={(event) => onLoad?.(event.target.naturalWidth, event.target.naturalHeight)}
      className={className}
    />
  );
};

export default MediaThumb;
