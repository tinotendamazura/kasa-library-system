import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import BookList from '../components/BookList';
import { Fade } from 'react-awesome-reveal';

const LibraryCatalog = () => {
  const { isLibrarian } = useAuth();
  
  return (
    <div className="bg-neutral-50 min-h-screen text-neutral-900 font-sans">
      
      {/* HERO / HEADER SECTION - Matching KasaHome Style */}
      <section className="bg-neutral-50 pt-12 md:pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Fade triggerOnce>
            {/* Meta Header */}
            <div className="flex items-center justify-center gap-6 text-xs uppercase text-neutral-500 tracking-widest mb-4">
              <span>RESOURCES</span>
              <span className="inline-block w-20 border-t border-neutral-300" aria-hidden="true" />
              <span>DIGITAL ARCHIVE</span>
            </div>

            <div className="text-center mb-8">
              <h1 className="font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight text-neutral-900 uppercase">
                KASA Online Library Catalog
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-neutral-600 text-base md:text-lg">
                Explore our curated collection of spiritual and academic materials. 
                Build your faith, one resource at a time.
              </p>
            </div>

            {/* Admin Action Row */}
            <div className="flex justify-center mb-10">
                {isLibrarian && (
                    <Link
                        to="/admin"
                        className="px-8 py-3 rounded-full bg-neutral-900 text-white text-xs font-bold uppercase tracking-widest shadow-sm hover:shadow-xl hover:-translate-y-[1px] transition duration-300"
                    >
                        Go to Dashboard
                    </Link>
                )}
            </div>
          </Fade>
        </div>
      </section>

      {/* MAIN CATALOG SECTION */}
      <main className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-neutral-200/70 shadow-sm p-6 md:p-10">
            <BookList />
          </div>
        </div>
      </main>
      
      {/* CTA / FOOTER BAND - Matching KasaHome Bottom Strip */}
      <section className="bg-neutral-900 text-neutral-100 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-400 uppercase mb-4">
                BORROWING POLICY
            </p>
            <p className="text-sm md:text-base text-neutral-300 mb-6">
                Contact a librarian via the WhatsApp link on any book card to borrow.
            </p>
            <div className="border-t border-neutral-800 pt-8 mt-8">
                <p className="text-xs text-neutral-500 tracking-wide">
                    &copy; {new Date().getFullYear()} Kakinada Adventist Students Association Library System.
                </p>
            </div>
        </div>
      </section>
    </div>
  );
};

export default LibraryCatalog;