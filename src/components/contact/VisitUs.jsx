import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Navigation } from 'lucide-react';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import { place } from '../../data/contacts';

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-secure pages: copy through a hidden text box
    const box = document.createElement('textarea');
    box.value = text;
    box.setAttribute('readonly', '');
    box.style.position = 'fixed';
    box.style.opacity = '0';
    document.body.appendChild(box);
    box.select();
    const done = document.execCommand('copy');
    box.remove();
    return done;
  }
};

const Detail = ({ label, children }) => (
  <div className="border-t border-card py-5 first:border-t-0 first:pt-0">
    <dt className="text-[13px] font-semibold uppercase tracking-[1.5px] text-gold-800">{label}</dt>
    <dd className="mt-1.5 text-[17px] leading-[1.55] text-navy">{children}</dd>
  </div>
);

const VisitUs = () => {
  const [status, setStatus] = useState('');
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const ok = await copyText(place.address);
    setStatus(ok ? 'Address copied' : 'Could not copy. Please select the address above.');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 2500);
  };

  return (
    <section id="visit" className="section-pad">
      <div className="container-kasa grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Visit us" title="Location & details" />
          <dl className="mt-10">
            <Detail label="Local church">{place.church}</Detail>
            <Detail label="Address">
              <address className="not-italic">
                {place.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
            </Detail>
            <Detail label="Sabbath worship">{place.sabbath}</Detail>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={place.directions} variant="navy" target="_blank" rel="noopener noreferrer">
              <Navigation size={20} aria-hidden="true" />
              Get directions
            </Button>
            <Button variant="outline" onClick={handleCopy}>
              {status === 'Address copied' ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
              Copy address
            </Button>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-[24px] text-sm font-semibold text-available">
            {status}
          </p>
        </div>

        <iframe
          src={place.mapEmbed}
          title={`Map to ${place.churchName}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[460px] w-full rounded-panel border border-card bg-tint-blue lg:h-[520px]"
        />
      </div>
    </section>
  );
};

export default VisitUs;
