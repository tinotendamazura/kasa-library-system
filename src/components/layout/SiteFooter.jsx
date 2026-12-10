import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import Button from '../ui/Button';
import { FacebookIcon, InstagramIcon } from '../ui/SocialIcons';
import { church } from '../../data/homeContent';
import { people, place, social } from '../../data/contacts';

const links = [
  { icon: Phone, label: `${people.pastor.name}: ${people.pastor.phone}`, href: people.pastor.call },
  { icon: MessageCircle, label: 'Librarian on WhatsApp', href: people.librarian.whatsapp, external: true },
  { icon: FacebookIcon, label: `Facebook: ${social.facebook.handle}`, href: social.facebook.url, external: true },
  { icon: InstagramIcon, label: `Instagram: ${social.instagram.handle}`, href: social.instagram.url, external: true },
  { icon: MapPin, label: 'Find us on Maps', href: place.mapLink, external: true },
];

// The closing section on every page. The Contact page points its button at the map instead.
const SiteFooter = ({ ctaLabel = 'Connect with us', ctaTo = '/contact', ctaHref }) => (
  <footer id="contact" className="bg-navy text-cream">
    <div className="container-kasa section-pad">
      <div className="max-w-3xl">
        <h2 className="font-serif text-[clamp(40px,5.4vw,72px)] font-medium leading-[1.05]">
          Come as you are. <em className="text-gold">Stay as family.</em>
        </h2>
        <p className="mb-8 mt-6 text-base leading-[1.6] text-muted-onNavy lg:text-lg">
          Whether you&rsquo;re new to Kakinada or new to faith, there&rsquo;s a seat for you this Sabbath.
        </p>
        {ctaHref ? <Button href={ctaHref}>{ctaLabel}</Button> : <Button to={ctaTo}>{ctaLabel}</Button>}
      </div>

      <div className="mt-14 border-t border-navy-600 pt-8">
        <p className="text-sm text-muted-onNavy">
          {church.name} · {church.fullName} · {church.region}
        </p>
        <ul className="mt-4 flex flex-col gap-x-8 gap-y-1 sm:flex-row sm:flex-wrap">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium transition-colors duration-150 hover:text-gold"
                >
                  <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
