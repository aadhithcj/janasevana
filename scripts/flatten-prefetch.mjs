// Runs after `next build`. The static export writes each page's prefetch data in a folder,
// e.g. out/about/__next.!KGVuKQ/about/__PAGE__.txt, but the router asks for the same file with
// the folders joined by dots: /about/__next.!KGVuKQ.about.__PAGE__.txt. A static host answers that
// with the 404 page (37KB), once per link in view. Copy each file to the name the router asks for.
//   node scripts/flatten-prefetch.mjs
import { copyFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith('__next.')) {
      for (const file of filesUnder(p)) {
        const flat = path.join(dir, [name, ...path.relative(p, file).split(path.sep)].join('.'));
        copyFileSync(file, flat);
        copied++;
      }
    } else if (name !== '_next') {
      walk(p);
    }
  }
}

walk('out');
console.log(`flatten-prefetch: ${copied} prefetch files copied`);
