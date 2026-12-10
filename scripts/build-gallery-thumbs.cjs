/*
 * Builds gallery thumbnails and video posters, and records each file's size and date.
 * It only reads from Firebase Storage; nothing there is changed.
 *
 * Run it again after uploading new media:
 *   npm install --no-save sharp @ffmpeg-installer/ffmpeg
 *   node scripts/build-gallery-thumbs.cjs
 *
 * Originals are cached in your temp folder (or the folder given as the first argument).
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const sharp = require('sharp');
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path;

const root = path.join(__dirname, '..');
const cacheDir = path.resolve(process.argv[2] || path.join(os.tmpdir(), 'kasa-gallery-media'));
const thumbDir = path.join(root, 'public', 'gallery-thumbs');
const manifestPath = path.join(root, 'src', 'data', 'galleryManifest.json');
const WIDTHS = [400, 800];

const env = fs.readFileSync(path.join(root, '.env.local'), 'utf8');
const bucket = env.match(/VITE_FIREBASE_STORAGE_BUCKET\s*=\s*["']?([^"'\r\n]+)/)[1].trim();
const api = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o`;

const getJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response.json();
};

const isImage = (name) => /\.(jpe?g|png|gif|webp|svg)$/i.test(name);

// Date from names such as 20260627_172252.jpg or "WhatsApp Image 2025-10-07 at ..."
const dateFromName = (name) => {
  const match = name.match(/^(?:IMG[-_]|VID[-_])?(20\d{2})(\d{2})(\d{2})[-_]/) || name.match(/(20\d{2})-(\d{2})-(\d{2})/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : null;
};

const exifDate = (exif) => {
  if (!exif) return null;
  const found = exif.toString('latin1').match(/20\d{2}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}/g);
  return found ? found.sort()[0].slice(0, 10).replaceAll(':', '-') : null;
};

const videoInfo = (file) => {
  const { stderr } = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' });
  return {
    codec: stderr.match(/Video: (\w+)/)?.[1] || null,
    date: stderr.match(/creation_time\s*:\s*(20\d{2}-\d{2}-\d{2})/)?.[1] || null,
  };
};

const posterFrame = (file, out) => {
  for (const second of ['1', '0']) {
    try {
      execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', second, '-i', file, '-frames:v', '1', out]);
      if (fs.existsSync(out)) return;
    } catch {
      // try the first frame instead
    }
  }
  throw new Error('could not read a video frame');
};

const listAll = async () => {
  const items = [];
  let token = '';
  do {
    const page = await getJson(`${api}?prefix=kasa_gallery%2F&maxResults=1000${token ? `&pageToken=${token}` : ''}`);
    items.push(...(page.items || []));
    token = page.nextPageToken || '';
  } while (token);
  return items.map((item) => item.name).filter((name) => name.split('/').length === 3 && !name.endsWith('/'));
};

// Matches slugify() in src/services/galleryNames.js
const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';

(async () => {
  fs.mkdirSync(cacheDir, { recursive: true });
  const names = await listAll();
  console.log(`${names.length} files in the gallery`);
  const manifest = {};
  const failed = [];

  for (const [index, name] of names.entries()) {
    const [, folder, fileName] = name.split('/');
    const key = `${folder}/${fileName}`;
    try {
      const meta = await getJson(`${api}/${encodeURIComponent(name)}`);
      // The cache name never comes straight from storage, so it cannot escape the cache folder
      const cached = path.join(cacheDir, `${slugify(key)}${path.extname(fileName).toLowerCase().replace(/[^.a-z0-9]/g, '')}`);
      if (!fs.existsSync(cached) || fs.statSync(cached).size !== Number(meta.size)) {
        const response = await fetch(`${api}/${encodeURIComponent(name)}?alt=media`);
        if (!response.ok) throw new Error(`download failed: ${response.status}`);
        fs.writeFileSync(cached, Buffer.from(await response.arrayBuffer()));
      }

      let source = cached;
      let captured = null;
      let codec;
      if (isImage(fileName)) {
        captured = exifDate((await sharp(cached).metadata()).exif);
      } else {
        const info = videoInfo(cached);
        captured = info.date;
        codec = info.codec;
        source = `${cached}.poster.png`;
        posterFrame(cached, source);
      }

      const albumSlug = slugify(folder);
      fs.mkdirSync(path.join(thumbDir, albumSlug), { recursive: true });
      const base = `${albumSlug}/${slugify(fileName)}`;
      const widths = [];
      let full;
      for (const width of WIDTHS) {
        const info = await sharp(source)
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 72 })
          .toFile(path.join(thumbDir, `${base}-${width}.webp`));
        widths.push(info.width);
        full = info;
      }

      manifest[key] = {
        thumb: base,
        widths,
        width: full.width,
        height: full.height,
        size: Number(meta.size),
        date: captured || dateFromName(fileName) || meta.timeCreated.slice(0, 10),
        ...(codec ? { codec } : {}),
      };
      console.log(`${index + 1}/${names.length} ${key}`);
    } catch (error) {
      failed.push(`${key}: ${error.message}`);
      console.log(`${index + 1}/${names.length} FAILED ${key}: ${error.message}`);
    }
  }

  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 1)}\n`);
  console.log(`Done. ${Object.keys(manifest).length} thumbnails, ${failed.length} failed.`);
  failed.forEach((line) => console.log(line));
})();
