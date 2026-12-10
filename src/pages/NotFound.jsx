import React from 'react';
import Button from '../components/ui/Button';
import SiteFooter from '../components/layout/SiteFooter';
import { usePageMeta } from '../components/library/usePageMeta';

// Shown for any address the site does not have. Marked so search engines leave it out.
const NotFound = () => {
  usePageMeta('Page not found | KASA', null, { noindex: true });

  return (
    <>
      <main className="container-kasa py-24 text-center lg:py-32">
        <p className="mb-3 text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">Page not found</p>
        <h1 className="font-serif text-[clamp(38px,4.6vw,56px)] font-semibold leading-[1.08] text-navy">
          We couldn&rsquo;t find that page
        </h1>
        <p className="mx-auto mb-8 mt-5 max-w-xl text-base leading-[1.6] text-muted lg:text-lg">
          The link may be old or mistyped. Try one of these instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button to="/" variant="navy">Go to the homepage</Button>
          <Button to="/library" variant="outline">Browse the library</Button>
        </div>
      </main>
      <SiteFooter />
    </>
  );
};

export default NotFound;
