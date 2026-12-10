import React from 'react';
import AboutHero from '../components/about/AboutHero';
import Identity from '../components/about/Identity';
import Milestones from '../components/about/Milestones';
import Mission from '../components/about/Mission';
import Membership from '../components/about/Membership';
import Ministries from '../components/about/Ministries';
import Beliefs from '../components/about/Beliefs';
import Belonging from '../components/about/Belonging';
import Leaders from '../components/about/Leaders';
import SiteFooter from '../components/layout/SiteFooter';
import { usePageMeta } from '../components/library/usePageMeta';
import { pageMeta } from '../data/seo';

const meta = pageMeta('/about');

const AboutKasa = () => {
  usePageMeta(meta.title, meta.description);

  return (
    <>
      <main>
        <AboutHero />
        <Identity />
        <Milestones />
        <Mission />
        <Membership />
        <Ministries />
        <Beliefs />
        <Belonging />
        <Leaders />
      </main>
      <SiteFooter />
    </>
  );
};

export default AboutKasa;
