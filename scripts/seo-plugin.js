/*
 * Build step for search engines and link previews. On every `npm run build` it:
 *   - puts the title, description, canonical address, preview tags and church details
 *     into index.html
 *   - writes about.html, library.html, gallery.html, contact.html and library/<book>.html,
 *     each with that page's own title and preview (Firebase serves them at /about and so on)
 *   - writes sitemap.xml with every page and book, and robots.txt
 * Books are read from Firebase's public book list. If that fails, the build still works
 * and only the book entries are left out.
 */
import fs from 'node:fs';
import path from 'node:path';
import { bookMeta, churchData, hiddenPaths, pages, site, websiteData } from '../src/data/seo.js';
import coverManifest from '../src/data/bookCovers.json';
import galleryManifest from '../src/data/galleryManifest.json';
import { cleanTitle } from '../src/services/bookText.js';

const escape = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const absolute = (route) => `${site.url}${route === '/' ? '/' : route}`;
const imageUrl = (src) => (src.startsWith('http') ? src : `${site.url}${encodeURI(src)}`);
const imageTags = (images = []) =>
  [...new Set(images)].map((src) => `<image:image><image:loc>${escape(imageUrl(src))}</image:loc></image:image>`).join('');

// Every gallery photo (videos left out), using the 800 copy the Gallery shows
const galleryImages = () =>
  (Array.isArray(galleryManifest) ? galleryManifest : Object.values(galleryManifest).flat())
    .filter((item) => item?.thumb && !/-mp4$/.test(item.thumb))
    .map((item) => `/gallery-thumbs/${item.thumb}-800.webp`);
const START = '<!--seo:start-->';
const END = '<!--seo:end-->';

// Tags that change from page to page
const pageTags = ({ title, description, route, image = site.image, imageAlt = site.imageAlt, type = 'website', defaultImage = true }) => {
  const url = absolute(route);
  const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`;
  return [
    START,
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${escape(site.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    `<meta property="og:image:alt" content="${escape(imageAlt)}" />`,
    ...(defaultImage ? ['<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />'] : []),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${imageUrl}" />`,
    END,
  ].join('\n    ');
};

// Tags that are the same on every page
const siteTags = () =>
  [
    '<meta name="theme-color" content="#10204A" />',
    // Lets Google show large picture previews of the site in search results
    '<meta name="robots" content="max-image-preview:large" />',
    '<link rel="apple-touch-icon" href="/kasa.jpg" />',
    ...(site.googleSiteVerification
      ? [`<meta name="google-site-verification" content="${escape(site.googleSiteVerification)}" />`]
      : []),
    `<script type="application/ld+json">${JSON.stringify([churchData, websiteData]).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');

const fetchBooks = async (env) => {
  const project = env.VITE_FIREBASE_PROJECT_ID;
  const key = env.VITE_FIREBASE_API_KEY;
  if (!project || !key) return [];
  const url = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/books?pageSize=300&key=${key}`;
  const text = (field) => (typeof field?.stringValue === 'string' ? field.stringValue.trim() : '');
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`status ${response.status}`);
    const { documents = [] } = await response.json();
    return documents
      .map((doc) => ({
        id: doc.name.split('/').pop(),
        title: cleanTitle(text(doc.fields?.title)),
        author: text(doc.fields?.author),
        description: text(doc.fields?.description),
        imageUrl: text(doc.fields?.imageUrl),
        updated: doc.updateTime?.slice(0, 10),
      }))
      .filter((book) => book.title && /^[A-Za-z0-9_-]+$/.test(book.id));
  } catch (error) {
    console.warn(`[seo] Could not read the book list (${error.message}). Book pages are left out of the sitemap.`);
    return [];
  }
};

const bookImage = (book) => {
  const small = coverManifest[book.id];
  // Files are named by the size asked for (320, 720), not the size that came out
  if (small && small.source === book.imageUrl) return `/book-covers/${book.id}-720.webp`;
  return book.imageUrl || site.image;
};

export default function seoPlugin(env) {
  const home = pages.find((page) => page.path === '/');
  let outDir = 'dist';

  return {
    name: 'kasa-seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return html.replace('<!--seo-->', `${pageTags({ ...home, route: '/' })}\n    ${siteTags()}`);
    },
    async closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const template = fs.readFileSync(indexPath, 'utf8');
      const swap = (tags) => template.replace(new RegExp(`${START}[\\s\\S]*?${END}`), tags);
      const write = (file, html) => {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      };

      for (const page of pages.filter((item) => item.path !== '/')) {
        write(path.join(outDir, `${page.path.slice(1)}.html`), swap(pageTags({ ...page, route: page.path })));
      }

      const books = await fetchBooks(env);
      for (const book of books) {
        const meta = bookMeta(book);
        const image = bookImage(book);
        write(
          path.join(outDir, 'library', `${book.id}.html`),
          swap(pageTags({ ...meta, route: `/library/${book.id}`, image, imageAlt: `Cover of ${book.title}`, type: 'book', defaultImage: image === site.image })),
        );
      }

      const urls = [
        ...pages.map((page) => {
          const images = page.path === '/gallery' ? [...(page.images || []), ...galleryImages()] : page.images;
          return `  <url><loc>${absolute(page.path)}</loc>${imageTags(images)}</url>`;
        }),
        ...books.map((book) => `  <url><loc>${absolute(`/library/${book.id}`)}</loc>${book.updated ? `<lastmod>${book.updated}</lastmod>` : ''}${imageTags([bookImage(book)])}</url>`),
      ];
      write(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`,
      );
      write(
        path.join(outDir, 'robots.txt'),
        `User-agent: *\n${hiddenPaths.map((route) => `Disallow: ${route}`).join('\n')}\n\nSitemap: ${site.url}/sitemap.xml\n`,
      );
      console.log(`[seo] ${pages.length} pages and ${books.length} books written to sitemap.xml`);
    },
  };
}
