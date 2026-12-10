import { ref, listAll, getDownloadURL, getMetadata } from 'firebase/storage';
import { storage } from '../firebase/config';
import { albums, captions } from '../data/galleryAlbums';
import manifest from '../data/galleryManifest.json';
import { dateFromName, isImage, slugify } from './galleryNames';

export const albumList = albums.map((album) => ({ ...album, slug: slugify(album.folder) }));

const urlCache = new Map();

// Full-size file address, fetched only when it is needed
export const getUrl = (item) => {
  if (!urlCache.has(item.key)) {
    const request = getDownloadURL(ref(storage, `kasa_gallery/${item.key}`)).catch((error) => {
      urlCache.delete(item.key);
      throw error;
    });
    urlCache.set(item.key, request);
  }
  return urlCache.get(item.key);
};

const uploadDate = async (itemRef) => {
  try {
    return (await getMetadata(itemRef)).timeCreated.slice(0, 10);
  } catch {
    return null;
  }
};

const newestFirst = (a, b) => (b.date || '').localeCompare(a.date || '') || a.key.localeCompare(b.key);

export const sortNewestFirst = (items) => [...items].sort(newestFirst);

export const loadAlbum = async (album) => {
  const result = await listAll(ref(storage, `kasa_gallery/${album.folder}`));
  const files = [...result.items].sort((a, b) => a.name.localeCompare(b.name));
  const usedIds = new Set();

  const items = files.map((itemRef, index) => {
    const key = `${album.folder}/${itemRef.name}`;
    const extension = itemRef.name.split('.').pop().toLowerCase();
    let id = slugify(itemRef.name.replace(/\.[^.]+$/, ''));
    if (usedIds.has(id)) id = `${id}-${slugify(extension)}`;
    usedIds.add(id);

    return {
      ...manifest[key],
      key,
      id,
      itemRef,
      albumSlug: album.slug,
      albumName: album.name,
      isVideo: !isImage(itemRef.name),
      caption: captions[key] || null,
      number: index + 1,
      downloadName: `kasa-${album.slug}-${String(index + 1).padStart(3, '0')}.${extension}`,
    };
  });

  // Files added since the thumbnails were last built still need a date
  await Promise.all(
    items
      .filter((item) => !item.date)
      .map(async (item) => {
        item.date = dateFromName(item.itemRef.name) || (await uploadDate(item.itemRef));
      }),
  );

  return sortNewestFirst(items);
};

export const altText = (item) =>
  item.caption ? `${item.albumName}: ${item.caption}` : `${item.albumName} ${item.isVideo ? 'video' : 'photo'} ${item.number}`;

export const thumbSrc = (item, size = 400) => `/gallery-thumbs/${item.thumb}-${size}.webp`;
