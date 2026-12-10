import React from 'react';
import { ArrowRight, ChevronDown, Download } from 'lucide-react';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import { beliefs, beliefsSection } from '../../data/aboutContent';

const half = Math.ceil(beliefs.length / 2);
const columns = [beliefs.slice(0, half), beliefs.slice(half)];

const Beliefs = () => (
  <section id="beliefs" className="section-pad">
    <div className="container-kasa">
      <SectionHeading eyebrow={beliefsSection.eyebrow} title={beliefsSection.title} centered />

      {/* Two columns on wide screens, numbered down each column */}
      <div className="mt-12 grid items-start gap-3 lg:grid-cols-2 lg:gap-x-6">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="space-y-3">
            {column.map((belief, index) => (
              <details key={belief.title} className="group rounded-2xl border border-card bg-white">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  <span>
                    {columnIndex * half + index + 1}. {belief.title}
                  </span>
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-gold-800 transition-transform duration-150 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-base leading-[1.6] text-muted">{belief.text}</p>
                  <p className="mt-2 text-sm italic text-muted">Key verses: {belief.verses}</p>
                </div>
              </details>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button
          href={beliefsSection.pdf.href}
          variant="navy"
          target="_blank"
          rel="noreferrer"
          aria-label="Download full 28 Fundamental Beliefs PDF"
        >
          <Download size={20} aria-hidden="true" />
          {beliefsSection.pdf.label}
        </Button>
        <Button to="/library">
          {beliefsSection.libraryLabel}
          <ArrowRight size={20} aria-hidden="true" />
        </Button>
      </div>
    </div>
  </section>
);

export default Beliefs;
