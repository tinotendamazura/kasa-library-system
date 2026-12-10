/*
 * Makes small copies of the book covers so the Library loads quickly.
 * It only reads from Firebase; nothing there is changed.
 *
 * Run it again after adding or replacing covers:
 *   npm install --no-save sharp
 *   node scripts/build-book-covers.cjs
 *
 * A cover without a small copy still shows, using the original file.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const outDir = path.join(root, 'public', 'book-covers');
const manifestPath = path.join(root, 'src', 'data', 'bookCovers.json');

const env = fs.readFileSync(path.join(root, '.env.local'), 'utf8');
const read = (key) => env.match(new RegExp(`${key}\\s*=\\s*["']?([^"'\\r\\n]+)`))[1].trim();
const booksUrl = `https://firestore.googleapis.com/v1/projects/${read('VITE_FIREBASE_PROJECT_ID')}/databases/(default)/documents/books?pageSize=300&key=${read('VITE_FIREBASE_API_KEY')}`;

(async () => {
  const response = await fetch(booksUrl);
  if (!response.ok) throw new Error(`Could not list books: ${response.status}`);
  const { documents = [] } = await response.json();
  fs.mkdirSync(outDir, { recursive: true });
  const manifest = {};

  for (const document of documents) {
    const id = document.name.split('/').pop().replace(/[^A-Za-z0-9_-]/g, '');
    const source = document.fields?.imageUrl?.stringValue;
    if (!source) continue;
    try {
      const file = await fetch(source);
      if (!file.ok) throw new Error(`status ${file.status}`);
      const buffer = Buffer.from(await file.arrayBuffer());
      const widths = [];
      for (const width of [320, 720]) {
        const info = await sharp(buffer)
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 78 })
          .toFile(path.join(outDir, `${id}-${width}.webp`));
        widths.push(info.width);
      }
      manifest[id] = { source, widths };
    } catch (error) {
      console.log(`Skipped ${id}: ${error.message}`);
    }
  }

  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 1)}\n`);
  console.log(`Done. ${Object.keys(manifest).length} covers.`);
})();
