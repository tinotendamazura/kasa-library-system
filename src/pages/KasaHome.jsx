import React from 'react';
import Hero from '../components/home/Hero';
import Scripture from '../components/home/Scripture';
import Gatherings from '../components/home/Gatherings';
import OurHeart from '../components/home/OurHeart';
import Values from '../components/home/Values';
import PrayerAndLibrary from '../components/home/PrayerAndLibrary';
import GalleryPreview from '../components/home/GalleryPreview';
import SiteFooter from '../components/layout/SiteFooter';

const KasaHome = () => (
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

export default KasaHome;
