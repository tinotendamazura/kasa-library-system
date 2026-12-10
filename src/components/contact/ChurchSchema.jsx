import React from 'react';
import { church } from '../../data/homeContent';
import { people, place, social } from '../../data/contacts';

// Church details for search engines (schema.org)
const data = {
  '@context': 'https://schema.org',
  '@type': 'Church',
  name: `${church.name} · ${church.fullName}`,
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

const ChurchSchema = () => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export default ChurchSchema;
