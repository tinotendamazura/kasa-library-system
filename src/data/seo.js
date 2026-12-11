// Search engine and link-preview settings for every page.
// Used in the browser (each page's title) and at build time (sitemap, robots.txt,
// and the small HTML file made for each page so previews show the right title).
import { church } from './homeContent';
import { people, place, social } from './contacts';
import { leaders } from './leaders';

export const site = {
  // The address Google should treat as the real one (KASA's own domain)
  url: 'https://kasachurch.in',
  name: 'KASA',
  fullName: church.fullName,
  locale: 'en_IN',
  // 1200 x 630 picture used when a link is shared on WhatsApp, Facebook and others
  image: '/images/og-kasa.jpg',
  imageAlt: 'KASA students and church members gathered together in the church sanctuary',
  // Paste the code from Google Search Console's "HTML tag" option here, for example 'AbC123...'
  googleSiteVerification: '',
};

// Pages listed in the sitemap. `path` must match the route in App.jsx.
// `images` are listed in the sitemap so Google can show them in search and Google Images
// (the Gallery's photos and each book's cover are added automatically at build time).
export const pages = [
  {
    path: '/',
    title: "KASA | Kakinada Adventist Students' Association",
    description:
      "KASA is a Seventh-day Adventist student church in Kakinada, Andhra Pradesh. Join us every Sabbath from 2:00 PM at the Seventh-day Adventist Church, Ashok Nagar.",
    images: [
      '/images/og-kasa.jpg',
      '/images/hero-group-1280.webp',
      '/images/gallery-church-family-768.webp',
      '/images/gallery-fellowship-meal-768.webp',
      '/images/gallery-kasa-group-460.webp',
    ],
  },
  {
    path: '/about',
    title: "About KASA | Kakinada Adventist Students' Association",
    description:
      'Who we are, our mission and objectives, membership, ministries, beliefs and leaders of the Kakinada Adventist Students Association (KASA).',
    images: [
      '/images/church-800.webp',
      ...leaders.map((leader) => (leader.thumb ? `/images/leaders/${leader.thumb}-560.webp` : leader.photo)),
    ],
  },
  {
    path: '/library',
    title: 'Library | KASA',
    description:
      'Borrow Christian books, study guides, devotionals and magazines free from the KASA library in Kakinada. Request any title on WhatsApp.',
  },
  {
    path: '/gallery',
    title: 'Gallery | KASA',
    description:
      "Photos and videos from KASA in Kakinada: Sabbath services, the Lord's Supper, PCM Day, KASA Dinner, Social Sundays, games and more.",
  },
  {
    path: '/contact',
    title: "Contact KASA | Kakinada Adventist Students' Association",
    description:
      'Call or message the KASA pastor, head elder or librarian, find the church in Ashok Nagar, Kakinada on the map, and follow KASA on Facebook and Instagram.',
  },
];

export const pageMeta = (path) => pages.find((page) => page.path === path);

// Search results show about 155 characters, so long text is cut at a word with an ellipsis
export const summarise = (text, limit = 155) => {
  const clean = String(text || '').replace(/\s+/g, ' ').replace(/^[^A-Za-z0-9"'(]+/, '').trim();
  if (clean.length <= limit) return clean;
  return `${clean.slice(0, limit).replace(/[\s,;:.-]+\S*$/, '')}…`;
};

export const bookMeta = (book) => {
  const by = book.author ? ` by ${book.author}` : '';
  return {
    title: `${book.title} | KASA Library`,
    description: summarise(book.description)
      ? summarise(book.description)
      : `Borrow ${book.title}${by} free from the KASA library in Kakinada. Request it on WhatsApp.`,
  };
};

// Pages that should never appear in search results
export const hiddenPaths = ['/admin'];

// Church details Google can show in search (schema.org)
export const churchData = {
  '@context': 'https://schema.org',
  '@type': 'Church',
  '@id': `${site.url}/#church`,
  name: `${site.name} · ${site.fullName}`,
  alternateName: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/kasa.jpg`,
  image: `${site.url}${site.image}`,
  telephone: people.pastor.phone.replace(/\s/g, ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: place.postal.street,
    addressLocality: place.postal.city,
    postalCode: place.postal.postcode,
    addressRegion: place.postal.region,
    addressCountry: place.postal.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: place.pin.lat, longitude: place.pin.lng },
  hasMap: place.mapLink,
  sameAs: [social.facebook.url, social.instagram.url],
};

export const websiteData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  alternateName: site.fullName,
  url: `${site.url}/`,
  inLanguage: 'en',
  publisher: { '@id': `${site.url}/#church` },
};
