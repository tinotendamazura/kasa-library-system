import React from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactCards from '../components/contact/ContactCards';
import VisitUs from '../components/contact/VisitUs';
import FollowOnline from '../components/contact/FollowOnline';
import SiteFooter from '../components/layout/SiteFooter';
import { usePageMeta } from '../components/library/usePageMeta';
import { pageMeta } from '../data/seo';

const meta = pageMeta('/contact');

const Contact = () => {
  usePageMeta(meta.title, meta.description);

  return (
    <>
      <main>
        <ContactHero />
        <ContactCards />
        <VisitUs />
        <FollowOnline />
      </main>
      <SiteFooter ctaLabel="Plan your Sabbath visit" ctaHref="#visit" />
    </>
  );
};

export default Contact;
