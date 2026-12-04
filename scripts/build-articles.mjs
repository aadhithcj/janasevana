// Builds the printed article pages from the owner's photos in assets-src/articles (not shipped).
// Writes public/articles/<name>.webp at the photo's own width (so the print stays readable)
// and <name>-sm.webp at 480px for the thumbnails.
// Run: node scripts/build-articles.mjs
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

await mkdir('public/articles', { recursive: true });
for (const file of (await readdir('assets-src/articles')).filter((f) => f.endsWith('.jpg'))) {
  const name = path.basename(file, '.jpg');
  const img = sharp(`assets-src/articles/${file}`);
  const a = await img.clone().webp({ quality: 80, effort: 6 }).toFile(`public/articles/${name}.webp`);
  const b = await img.clone().resize({ width: 480 }).webp({ quality: 72, effort: 6 }).toFile(`public/articles/${name}-sm.webp`);
  console.log(`${name}: ${a.width}x${a.height} ${(a.size / 1024).toFixed(0)}KB, small ${(b.size / 1024).toFixed(0)}KB`);
}
