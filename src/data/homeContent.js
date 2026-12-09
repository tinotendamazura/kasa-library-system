// All editable homepage facts and copy live here.

export const church = {
  name: 'KASA Church',
  fullName: "Kakinada Adventist Students' Association",
  region: 'Kakinada, Andhra Pradesh',
  venue: 'Seventh-day Adventist Church, Ashok Nagar, Kakinada',
  sabbathStart: '2:00 PM',
  sabbathHours: '2:00 PM to 5:00 PM',
};

export const contacts = {
  pastor: { name: 'Pastor Abhishek', phone: '+91 91331 60908', href: 'tel:+919133160908' },
  librarian: { label: 'Librarian on WhatsApp', href: 'https://wa.me/919133983654' },
  instagram: 'https://www.instagram.com/kasa_pcm?igsh=MXQ2M3czOTM5Y2lzNw%3D%3D&utm_source=qr',
  facebook: 'https://www.facebook.com/share/17funy15zb/?mibextid=wwXIfr',
  maps: 'https://maps.app.goo.gl/7QbHyqAzohuXLgsW7',
};

export const verse = {
  text: 'Let no man despise thy youth; but be thou an example of the believers, in word, in conversation, in charity, in spirit, in faith, in purity.',
  reference: '1 Timothy 4:12 · KJV',
};

export const gatherings = [
  { name: 'Prayer Band', when: 'Daily · Morning and evening', note: 'Prayer and devotion together.' },
  { name: 'Vespers', when: 'Friday', note: 'Welcoming the Sabbath as the week closes.' },
  { name: 'Sabbath School', when: 'Sabbath', note: 'Studying the Bible and learning from one another.' },
  { name: 'Divine Worship', when: `Sabbath · ${church.sabbathHours}`, note: 'Our main gathering of worship and fellowship.', featured: true },
];

export const values = [
  { title: 'Christ-centred', text: 'Everything begins and ends with Christ, His Word, and His mission.' },
  { title: 'Prayer-driven', text: 'Daily prayer is not an event, it is our lifestyle together.' },
  { title: 'Students first', text: 'A safe, welcoming space designed around real student life.' },
  { title: 'Community', text: 'No one walks alone. Hostels, campuses, and crews are family.' },
  { title: 'Excellence', text: 'We serve with integrity and creativity to honor God.' },
  { title: 'Mission', text: 'Every student, every hostel, every campus, reached with hope.' },
];

export const libraryCategories = ['Devotionals', 'Bible studies', 'Books', 'Sabbath School guides'];

export const galleryPreview = [
  { name: 'gallery-church-family', width: 768, label: 'Church family', alt: 'KASA students and church elders gathered inside the church sanctuary' },
  { name: 'gallery-fellowship-meal', width: 768, label: 'Fellowship meal', alt: 'KASA students sharing a meal around a long table' },
  { name: 'gallery-pcm-day', width: 460, label: 'PCM Day', alt: 'KASA members and church family under the Public Campus Ministry Day banner' },
];
