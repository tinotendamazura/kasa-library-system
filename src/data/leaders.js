// KASA leadership team, shown on the About page.
//
// To add or change a leader:
//   name   Full name
//   role   Title as it should appear
//   photo  Path to the original photo in the public folder
//   thumb  Optional. Name of the square copies in public/images/leaders
//          ({thumb}-320.webp and {thumb}-560.webp). Leave it out to use `photo`.

// The year the team is serving, for example '2026 to 2027'. Hidden while empty.
export const leadershipTerm = '2026-27';

export const leaders = [
  { name: 'Benjie Tasiyana', role: 'KASA President', photo: '/benjie.jpeg', thumb: 'benjie' },
  { name: 'Praise Shumba', role: 'KASA Vice President', photo: '/praise.jpeg', thumb: 'praise' },
  { name: 'Tadiwa Musonza', role: 'Secretary', photo: '/Tadiwa.jpeg', thumb: 'tadiwa' },
  { name: 'Tinotenda K. Mazura', role: 'Ministries Leader', photo: '/tinotenda.jpeg', thumb: 'tinotenda' },
  { name: 'Tino Makuvire', role: 'Media Director', photo: '/Tino Makuvire.jpeg', thumb: 'tino-makuvire' },
  { name: 'Lindiwe Gutukunuhwa', role: 'Social Coordinator', photo: '/lindiwe.jpeg', thumb: 'lindiwe' },
  { name: 'Peace Mafa', role: 'Social Coordinator', photo: '/peace.jpeg', thumb: 'peace' },
  { name: 'Nyasha Mhere', role: 'Treasurer', photo: '/nyasha.jpeg', thumb: 'nyasha' },
  { name: 'Dayana Vaddi', role: 'Treasurer', photo: '/dayana.jpeg', thumb: 'dayana' },
];
