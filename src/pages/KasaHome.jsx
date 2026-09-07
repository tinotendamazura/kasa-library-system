import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import ConnectSidebar from '../components/ConnectSidebar';

const ImageSlider = () => {
  const images = ['/1.jpg', '/2.jpg', '/3.jpg', '/4.jpg'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000); // 5s per slide
    return () => clearInterval(id);
  }, [images.length]);

  return (
    // give slider a lower z so ConnectSidebar (z-50) sits on top and negative-left can place it outside the slider
    <div className="relative w-full max-w-5xl mx-auto mt-6 overflow-hidden shadow-md bg-neutral-100 z-10">
      {/* 16:9 container similar to VOUS video block */}
      <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`KASA highlight ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const KasaHome = () => {
  return (
    <div className="bg-neutral-50 text-neutral-900 font-sans">
      {/* HERO SECTION - centered, large headline like the example (no visible panel) */}
      <section className="relative bg-neutral-50">
        {/* reduced vertical spacing for a more compact hero */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <Fade triggerOnce>
            {/* Meta / small header row (centered) */}
            <div className="flex items-center justify-center gap-6 text-xs uppercase text-neutral-500 tracking-widest mb-4">
              <span>KAKINADA ADVENTIST STUDENTS' ASSOCIATION</span>
              <span className="inline-block w-20 border-t border-neutral-300" aria-hidden="true" />
              <span>Join us every Sabbath from 1400pm - 1700pm </span>
            </div>

            {/* Big centered headline */}
            <div className="text-center">
              {/* slightly smaller headline for better balance */}
              <h2 className="font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight text-neutral-900">
                WELCOME TO K.A.S.A CHURCH
              </h2>
              <p className="mt-4 max-w-3xl mx-auto text-neutral-600 text-base md:text-lg">
                KASA Church is a student-driven community on mission to love Jesus,
                serve our campuses, and create a spiritual home for every student.
              </p>
            </div>

            {/* Media block below the headline (wide, centered) */}
            <div className="mt-8 flex justify-center">
              {/* make this parent relative so ConnectSidebar (absolute) can position itself beside the images */}
              <div className="relative w-full max-w-5xl">
                <ImageSlider />
                {/* ConnectSidebar overlays the left side of the slider on md+ screens */}
                <ConnectSidebar />
              </div>
            </div>
          </Fade>
        </div>
      </section>


      {/* THREE-COLUMN MISSION SECTION */}
      <section className="bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
              OUR HEART
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold text-neutral-900">
              A campus family on mission together
            </h2>
            <p className="text-sm md:text-base text-neutral-600">
              KASA exists to help students follow Jesus, grow in community, and
              live out the gospel on every campus and hostel in Kakinada.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white border border-neutral-200/70 shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                RESOURCES
              </p>
              <h3 className="text-lg font-semibold text-neutral-900">
                Spiritual materials, always within reach
              </h3>
              <p className="text-sm text-neutral-600">
                Access devotionals, books, and study guides curated for students.
                Discover content that helps you grow in Scripture and everyday faith.
              </p>
              <Link
                to="/library"
                className="mt-auto text-sm font-semibold text-neutral-900 inline-flex items-center gap-1 hover:gap-2 transition-all"
              >
                Browse Library
                <span aria-hidden>→</span>
              </Link>
            </div>

            <div className="rounded-2xl bg-white border border-neutral-200/70 shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                MISSION
              </p>
              <h3 className="text-lg font-semibold text-neutral-900">
                Public Campus Ministry in motion
              </h3>
              <p className="text-sm text-neutral-600">
                Learn about KASA&apos;s call to reach students, serve campuses,
                and represent Jesus in hostels, classrooms, and beyond.
              </p>
              <Link
                to="/about"
                className="mt-auto text-sm font-semibold text-neutral-900 inline-flex items-center gap-1 hover:gap-2 transition-all"
              >
                Read Our Story
                <span aria-hidden>→</span>
              </Link>
            </div>

            <div className="rounded-2xl bg-white border border-neutral-200/70 shadow-sm hover:shadow-xl hover:shadow-black/20 transform hover:-translate-y-1 transition duration-200 p-6 flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                COMMUNITY
              </p>
              <h3 className="text-lg font-semibold text-neutral-900">
                Prayer, Sabbath, and serving together
              </h3>
              <p className="text-sm text-neutral-600">
                Join our daily Prayer Band, Sabbath services, and volunteering.
                Find your people and grow in a vibrant, Christ‑centered community.
              </p>
              <Link
                to="/contact"
                className="mt-auto text-sm font-semibold text-neutral-900 inline-flex items-center gap-1 hover:gap-2 transition-all"
              >
                Connect with Us
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
       {/* QUICK LINKS STRIP */}
      <section className="bg-neutral-900 text-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <p className="text-neutral-300">
              Access your spiritual materials 24/7. Build your faith, one resource at a time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/library"
                className="px-5 py-2 rounded-full bg-white text-neutral-900 font-semibold text-xs shadow-sm hover:shadow-md hover:-translate-y-[1px] transition"
              >
                Open Library
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2 rounded-full border border-neutral-600 text-neutral-100 font-semibold text-xs hover:bg-neutral-800 transition"
              >
                Connect with Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES / HIGHLIGHTS STRIP */}
      <section className="bg-white border-y border-neutral-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="max-w-md space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                WHAT MATTERS TO US
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold text-neutral-900">
                Simple values that shape everything
              </h3>
              <p className="text-sm md:text-base text-neutral-600">
                Every gathering, resource, and conversation is built around a few
                core convictions that define KASA&apos;s culture.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 w-full md:max-w-xl text-sm">
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 hover:shadow-xl hover:shadow-black/15 transform hover:-translate-y-1 transition duration-200">
                <p className="font-semibold text-neutral-900 mb-1">Christ‑centered</p>
                <p className="text-xs text-neutral-600">
                  Everything begins and ends with Christ, His Word, and His mission.
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 hover:shadow-xl hover:shadow-black/15 transform hover:-translate-y-1 transition duration-200">
                <p className="font-semibold text-neutral-900 mb-1">Students first</p>
                <p className="text-xs text-neutral-600">
                  A safe, welcoming space designed around real student life.
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 hover:shadow-xl hover:shadow-black/15 transform hover:-translate-y-1 transition duration-200">
                <p className="font-semibold text-neutral-900 mb-1">Prayer‑driven</p>
                <p className="text-xs text-neutral-600">
                  Daily prayer is not an event, it is our lifestyle together.
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 hover:shadow-xl hover:shadow-black/15 transform hover:-translate-y-1 transition duration-200">
                <p className="font-semibold text-neutral-900 mb-1">Community</p>
                <p className="text-xs text-neutral-600">
                  No one walks alone. Hostels, campuses, and crews are family.
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 hover:shadow-xl hover:shadow-black/15 transform hover:-translate-y-1 transition duration-200">
                <p className="font-semibold text-neutral-900 mb-1">Excellence</p>
                <p className="text-xs text-neutral-600">
                  We serve with integrity and creativity to honor God.
                </p>
              </div>
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 hover:shadow-xl hover:shadow-black/15 transform hover:-translate-y-1 transition duration-200">
                <p className="font-semibold text-neutral-900 mb-1">Mission</p>
                <p className="text-xs text-neutral-600">
                  Every student, every hostel, every campus—reached with hope.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FOOTER BAND */}
      <section className="bg-neutral-900 text-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-lg">
              <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-400 uppercase">
                NEXT STEP
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">
                Ready to take a step with KASA?
              </h3>
              <p className="text-sm md:text-base text-neutral-300">
                Whether you need prayer, want to join a Sabbath gathering, or
                simply have questions, there&apos;s a place for you here.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-7 py-3 rounded-full bg-white text-neutral-900 text-sm font-semibold shadow-sm hover:shadow-md hover:-translate-y-[1px] transition"
              >
                Talk to Us
              </Link>
              <Link
                to="/about"
                className="px-7 py-3 rounded-full border border-neutral-500 text-sm font-semibold text-neutral-100 hover:bg-neutral-800 transition"
              >
                Explore Our Mission
              </Link>
              <a
                href="https://maps.app.goo.gl/7QbHyqAzohuXLgsW7"
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3 rounded-full bg-white text-neutral-900 text-sm font-semibold shadow-sm hover:shadow-md hover:-translate-y-[1px] transition"
                aria-label="Get directions to KASA on Google Maps"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default KasaHome;
