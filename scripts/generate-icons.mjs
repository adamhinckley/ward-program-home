// Copies the Ward Program app's icon into this site, so both use the same artwork (the
// foil-stamped folded program on navy). Run with `npm run icons` after the app's icon changes,
// and commit the output. It reads the app's main branch from a local clone:
//   APP_REPO=/path/to/ward-program npm run icons   (default: ../ward-program)
// - public/logo.svg and public/favicon.svg: the app's small icon (app/icon.svg)
// - public/favicon.ico (16 and 32), apple-touch-icon.png (180), icon-192.png, icon-512.png
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const appRepo = path.resolve(process.env.APP_REPO ?? '../ward-program');
const ref = process.env.APP_REF ?? 'origin/main';

/** @param {string} file a path inside the app repo */
const fromApp = (file) => execFileSync('git', ['-C', appRepo, 'show', `${ref}:${file}`], { maxBuffer: 10 * 1024 * 1024 });

const copies = [
  ['app/icon.svg', 'public/logo.svg'],
  ['app/icon.svg', 'public/favicon.svg'],
  ['app/favicon.ico', 'public/favicon.ico'],
  ['app/apple-icon.png', 'public/apple-touch-icon.png'],
  ['public/icon-192.png', 'public/icon-192.png'],
  ['public/icon-512.png', 'public/icon-512.png']
];

for (const [source, target] of copies) {
  await writeFile(target, fromApp(source));
}
console.log(`icons copied from ${appRepo} (${ref}) to public/`);
