// Small helpers for gallery file names and dates

export const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';

export const isImage = (name) => /\.(jpe?g|png|gif|webp|svg)$/i.test(name);

// Date from names such as 20260627_172252.jpg or "WhatsApp Image 2025-10-07 at ..."
export const dateFromName = (name) => {
  const match = name.match(/^(?:IMG[-_]|VID[-_])?(20\d{2})(\d{2})(\d{2})[-_]/) || name.match(/(20\d{2})-(\d{2})-(\d{2})/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : null;
};

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

// "2025-10-07" becomes "7 Oct 2025"; returns null when there is no usable date
export const formatDate = (isoDate) => {
  const date = isoDate ? new Date(`${isoDate}T00:00:00Z`) : null;
  return date && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : null;
};

export const countLabel = (items) => {
  const videos = items.filter((item) => item.isVideo).length;
  const photos = items.length - videos;
  const parts = [];
  if (photos) parts.push(`${photos} ${photos === 1 ? 'photo' : 'photos'}`);
  if (videos) parts.push(`${videos} ${videos === 1 ? 'video' : 'videos'}`);
  return parts.join(' · ');
};
