import React from 'react';
import Hero from '../components/home/Hero';
import Scripture from '../components/home/Scripture';
import Gatherings from '../components/home/Gatherings';
import OurHeart from '../components/home/OurHeart';
import Values from '../components/home/Values';
import PrayerAndLibrary from '../components/home/PrayerAndLibrary';
import GalleryPreview from '../components/home/GalleryPreview';
import SiteFooter from '../components/layout/SiteFooter';
import { usePageMeta } from '../components/library/usePageMeta';
import { pageMeta } from '../data/seo';

const meta = pageMeta('/');

const KasaHome = () => {
  usePageMeta(meta.title, meta.description);
  return (
  <>
    <main>
      <Hero />
      <Scripture />
      <Gatherings />
      <OurHeart />
      <Values />
      <PrayerAndLibrary />
      <GalleryPreview />
    </main>
    <SiteFooter />
  </>
  );
};

export default KasaHome;
