// Every contact detail on the website lives here: the Contact page, the footer on
// every page, the homepage prayer form and the Library WhatsApp button all read it.
import { church } from './homeContent';

const digits = (phone) => phone.replace(/\D/g, '');
const callLink = (phone) => `tel:+${digits(phone)}`;
const whatsappLink = (phone, text) =>
  `https://wa.me/${digits(phone)}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

const pastorPhone = '+91 91331 60908';
const elderPhone = '+91 99088 57545';
const librarianPhone = '+91 91339 83654';

export const people = {
  pastor: {
    role: 'Church Pastor',
    name: 'Pastor Abhishek',
    phone: pastorPhone,
    call: callLink(pastorPhone),
    whatsapp: whatsappLink(pastorPhone),
  },
  elder: {
    role: 'Head Elder',
    name: 'Elder Thomas Kolli',
    phone: elderPhone,
    call: callLink(elderPhone),
    whatsapp: whatsappLink(elderPhone),
  },
  librarian: {
    role: 'Librarian · Book borrowing',
    name: 'KASA Library',
    phone: librarianPhone,
    whatsappNumber: digits(librarianPhone),
    // Same opening as the Library page's Borrow button, without a book title
    whatsapp: whatsappLink(librarianPhone, 'Hello KASA Librarian, I would like to borrow a book.'),
  },
};

// The map pin comes from the church's Google Maps listing ("Seventh Day Adventist Church", Kakinada)
const pin = { lat: 16.968049, lng: 82.221106 };

export const place = {
  churchName: 'Kakinada Seventh-day Adventist Church',
  church: 'Kakinada Seventh-day Adventist Church, Ashok Nagar',
  // As listed on Google Maps; X69C+6C9 is the church's Plus Code
  addressLines: ['X69C+6C9, Ashok Nagar', 'Kakinada, Andhra Pradesh 533004', 'India'],
  address: 'X69C+6C9, Ashok Nagar, Kakinada, Andhra Pradesh 533004, India',
  postal: { street: 'X69C+6C9, Ashok Nagar', city: 'Kakinada', postcode: '533004', region: 'Andhra Pradesh', country: 'IN' },
  sabbath: `Every Saturday, ${church.sabbathHours}`,
  pin,
  mapLink: 'https://maps.app.goo.gl/HBWfHX4uJy6J2Gn66',
  mapEmbed: `https://maps.google.com/maps?q=${pin.lat},${pin.lng}&z=17&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${pin.lat},${pin.lng}`,
};

export const social = {
  facebook: {
    network: 'Facebook',
    handle: 'KASA',
    url: 'https://www.facebook.com/share/17funy15zb/?mibextid=wwXIfr',
    line: 'Updates, events and Sabbath highlights',
  },
  instagram: {
    network: 'Instagram',
    handle: '@KASA_PCM',
    url: 'https://www.instagram.com/kasa_pcm/',
    line: 'Photos and stories from campus life',
  },
};
