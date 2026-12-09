import React from 'react';
import { Camera, MapPin, MessageCircle, Phone, ThumbsUp } from 'lucide-react';
import Button from '../ui/Button';
import { church, contacts } from '../../data/homeContent';

// Lucide has no brand logos, so social links pair a generic icon with the network name
const links = [
  { icon: Phone, label: `${contacts.pastor.name}: ${contacts.pastor.phone}`, href: contacts.pastor.href },
  { icon: MessageCircle, label: contacts.librarian.label, href: contacts.librarian.href, external: true },
  { icon: Camera, label: 'Instagram', href: contacts.instagram, external: true },
  { icon: ThumbsUp, label: 'Facebook', href: contacts.facebook, external: true },
  { icon: MapPin, label: 'Find us on Maps', href: contacts.maps, external: true },
];

const SiteFooter = () => (
  <footer id="contact" className="bg-navy text-cream">
    <div className="container-kasa section-pad">
      <div className="max-w-3xl">
        <h2 className="font-serif text-[clamp(40px,5.4vw,72px)] font-medium leading-[1.05]">
          Come as you are. <em className="text-gold">Stay as family.</em>
        </h2>
        <p className="mb-8 mt-6 text-base leading-[1.6] text-muted-onNavy lg:text-lg">
          Whether you&rsquo;re new to Kakinada or new to faith, there&rsquo;s a seat for you this Sabbath.
        </p>
        <Button to="/contact">Connect with us</Button>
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
                  {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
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
