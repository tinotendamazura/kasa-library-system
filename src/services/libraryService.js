import { db } from '../firebase/config';
import { bookCategories, categoryOrder } from '../data/bookCategories';
import coverManifest from '../data/bookCovers.json';
import { slugify } from './galleryNames';
import { cleanTitle } from './bookText';

const TINTS = ['bg-tint-blue', 'bg-tint-gold', 'bg-tint-green', 'bg-tint-rose'];

const text = (value) => (typeof value === 'string' ? value.trim() : '');

let createdTimesRequest;

// When each record was created. The Firebase web SDK does not give this, so it is read over REST.
export const getCreatedTimes = () => {
  if (!createdTimesRequest) {
    const { projectId, apiKey } = db.app.options;
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/books?pageSize=300&mask.fieldPaths=title&key=${apiKey}`;
    createdTimesRequest = fetch(url)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.status))))
      .then(({ documents = [] }) =>
        Object.fromEntries(documents.map((doc) => [doc.name.split('/').pop(), Date.parse(doc.createTime)])),
      )
      .catch(() => {
        createdTimesRequest = undefined;
        return {};
      });
  }
  return createdTimesRequest;
};

// Cover uploads are named with the upload time, used if the creation time is unavailable
const uploadTime = (url) => Number(url.match(/book_covers%2F(\d{13})-/)?.[1] || 0);

export const toBook = (id, data) => {
  const imageUrl = text(data.imageUrl);
  const small = coverManifest[id];

  return {
    id,
    title: cleanTitle(text(data.title)),
    author: text(data.author),
    description: text(data.description),
    category: text(data.category) || bookCategories[id] || '',
    language: text(data.language),
    imageUrl,
    // The small copy is used only while the book still has the cover it was made from
    cover: small && small.source === imageUrl ? { id, widths: small.widths } : null,
    copiesTotal: Number(data.copiesTotal || 0),
    copiesAvailable: Number(data.copiesAvailable || 0),
    uploaded: uploadTime(imageUrl),
  };
};

// Newest first, with a background tint that rotates through the four colours
export const orderBooks = (books, createdTimes) =>
  books
    .map((book) => ({ ...book, added: createdTimes[book.id] || book.uploaded }))
    .sort((a, b) => b.added - a.added || a.title.localeCompare(b.title))
    .map((book, index) => ({ ...book, tint: TINTS[index % TINTS.length] }));

export const listCategories = (books) => {
  const used = [...new Set(books.map((book) => book.category).filter(Boolean))];
  const rank = (name) => (categoryOrder.includes(name) ? categoryOrder.indexOf(name) : categoryOrder.length);
  return used
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((name) => ({ name, slug: slugify(name) }));
};

export const listAuthors = (books) =>
  [...new Set(books.map((book) => book.author).filter(Boolean))].sort((a, b) => a.localeCompare(b));

export const filterBooks = (books, { q, category, by, sort, available }) => {
  const needle = q.trim().toLowerCase();
  const matches = books.filter(
    (book) =>
      (!needle ||
        [book.title, book.author, book.description, book.category].some((value) => value.toLowerCase().includes(needle))) &&
      (!category || slugify(book.category) === category) &&
      (!by || book.author === by) &&
      (!available || book.copiesAvailable > 0),
  );

  if (sort === 'title') return matches.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'available') {
    return matches.sort((a, b) => Number(b.copiesAvailable > 0) - Number(a.copiesAvailable > 0));
  }
  return matches;
};

export const relatedBooks = (books, book, limit = 4) => {
  const score = (other) =>
    Number(Boolean(book.category) && other.category === book.category) * 2 +
    Number(Boolean(book.author) && other.author === book.author);
  return books
    .filter((other) => other.id !== book.id && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
};
