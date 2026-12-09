import React from 'react';

// A 4:5 photo, either arched like a church window or softly rounded
const ArchImage = ({ name, width, alt, label, arched = true }) => (
  <figure>
    <img
      src={`/images/${name}-${width}.webp`}
      srcSet={`/images/${name}-400.webp 400w, /images/${name}-${width}.webp ${width}w`}
      sizes="(min-width: 768px) 30vw, 92vw"
      width="400"
      height="500"
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`aspect-[4/5] w-full bg-gold-100 object-cover ${
        arched ? 'rounded-b-[18px] rounded-t-[250px]' : 'rounded-[20px]'
      }`}
    />
    <figcaption className="mt-3 text-center text-sm font-medium text-muted">{label}</figcaption>
  </figure>
);

export default ArchImage;
