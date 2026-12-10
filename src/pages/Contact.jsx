import React from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactCards from '../components/contact/ContactCards';
import VisitUs from '../components/contact/VisitUs';
import FollowOnline from '../components/contact/FollowOnline';
import ChurchSchema from '../components/contact/ChurchSchema';
import SiteFooter from '../components/layout/SiteFooter';
import { usePageMeta } from '../components/library/usePageMeta';

const Contact = () => {
  usePageMeta(
    "Contact KASA | Kakinada Adventist Students' Association",
    'Call or message the KASA pastor, head elder or librarian, find the church in Kakinada on the map, and follow KASA on Facebook and Instagram.',
  );

  return (
    <>
      <main>
        <ContactHero />
        <ContactCards />
        <VisitUs />
        <FollowOnline />
      </main>
      <SiteFooter ctaLabel="Plan your Sabbath visit" ctaHref="#visit" />
      <ChurchSchema />
    </>
  );
};

export default Contact;
