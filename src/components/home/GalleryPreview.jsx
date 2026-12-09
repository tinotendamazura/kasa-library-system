import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ArchImage from '../ui/ArchImage';
import { galleryPreview } from '../../data/homeContent';

const GalleryPreview = () => (
  <section id="gallery" className="pb-16 lg:pb-[100px]">
    <div className="container-kasa">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-serif text-[clamp(38px,4.6vw,56px)] font-medium leading-[1.08]">
          Moments of <em className="text-gold-700">fellowship</em>
        </h2>
        <Link
          to="/gallery"
          className="inline-flex min-h-[44px] items-center gap-2 font-semibold transition-colors duration-150 hover:text-gold-700"
        >
          See the full gallery
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
        {galleryPreview.map((photo, index) => (
          <ArchImage key={photo.name} {...photo} arched={index !== 1} />
        ))}
      </div>
    </div>
  </section>
);

export default GalleryPreview;
