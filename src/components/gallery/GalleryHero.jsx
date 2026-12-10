import React from 'react';
import { Image, LayoutGrid, Video } from 'lucide-react';

const types = [
  { value: 'all', label: 'All media', icon: LayoutGrid },
  { value: 'photos', label: 'Photos', icon: Image },
  { value: 'videos', label: 'Videos', icon: Video },
];

const GalleryHero = ({ type, onTypeChange }) => (
  <section className="relative overflow-hidden bg-navy text-cream">
    <div aria-hidden="true" className="absolute -right-32 -top-48 h-[520px] w-[520px] rounded-full bg-navy-700" />
    <div className="container-kasa relative flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-20">
      <div>
        <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-300">Gallery</p>
        <h1 className="mt-3 font-serif text-[clamp(44px,5.6vw,76px)] font-semibold leading-[1.02]">
          Moments of <em className="font-medium text-gold">fellowship</em>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-[1.6] text-muted-soft lg:text-lg">
          Explore the journey of our student community through our shared memories and highlights.
        </p>
      </div>

      <div role="group" aria-label="Media type" className="flex self-start rounded-full bg-navy-700 p-1.5 ring-1 ring-navy-600 lg:self-auto">
        {types.map((option) => {
          const Icon = option.icon;
          const active = type === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onTypeChange(option.value)}
              className={`flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-colors duration-150 sm:px-5 ${
                active ? 'bg-cream text-navy' : 'text-cream hover:text-gold'
              }`}
            >
              <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  </section>
);

export default GalleryHero;
