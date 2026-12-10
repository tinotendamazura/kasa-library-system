// KASA leadership team, shown on the About page and the Contact page.
//
// To add or change a leader:
//   name   Full name
//   role   Title as it should appear
//   photo  Path to the original photo in the public folder
//   thumb  Optional. Name of the square copies in public/images/leaders
//          ({thumb}-320.webp and {thumb}-560.webp). Leave it out to use `photo`.
//   tier   Row on the Contact page diagram: 'top', 'middle' or 'bottom'

// The year the team is serving, for example '2026 to 2027'. Hidden while empty.
export const leadershipTerm = '';

export const leaders = [
  { name: 'Benjie Tasiyana', role: 'KASA President', photo: '/benjie.jpeg', thumb: 'benjie', tier: 'top' },
  { name: 'Praise Shumba', role: 'KASA Vice President', photo: '/praise.jpeg', thumb: 'praise', tier: 'top' },
  { name: 'Tadiwa', role: 'Secretary', photo: '/Tadiwa.jpeg', thumb: 'tadiwa', tier: 'middle' },
  { name: 'Tinotenda K. Mazura', role: 'Ministries Leader', photo: '/tinotenda.jpeg', thumb: 'tinotenda', tier: 'bottom' },
  { name: 'Tino Makuvire', role: 'Media Director', photo: '/Tino Makuvire.jpeg', thumb: 'tino-makuvire', tier: 'bottom' },
  { name: 'Lindiwe Gutukunuhwa', role: 'Social Coordinator', photo: '/lindiwe.jpeg', thumb: 'lindiwe', tier: 'bottom' },
  { name: 'Peace Mafa', role: 'Social Coordinator', photo: '/peace.jpeg', thumb: 'peace', tier: 'bottom' },
  { name: 'Nyasha Mhere', role: 'Treasurer', photo: '/nyasha.jpeg', thumb: 'nyasha', tier: 'bottom' },
  { name: 'Dayana Vaddi', role: 'Treasurer', photo: '/dayana.jpeg', thumb: 'dayana', tier: 'bottom' },
];
