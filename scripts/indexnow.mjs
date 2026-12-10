// Tells Bing (and the other IndexNow search engines: Yandex, Seznam, Naver, Yep) which pages
// changed, so they recrawl them in minutes instead of waiting for the next sitemap visit.
// https://www.indexnow.org/documentation
//
// Run it after a production deploy, not during the build: IndexNow fetches the key file from
// the live site, and the script checks the live sitemap before sending. The GitHub Action in
// .github/workflows/indexnow.yml runs it with --from after every production deploy.
//
// Usage:
//   npm run indexnow -- --from <commit>
//   npm run indexnow -- --since 2026-12-10
//   npm run indexnow -- --all
//   (prefix with INDEXNOW_KEY=<key> to override public/<32 hex>.txt; add --dry-run to preview)
//
// A page counts as changed only when its `updated` date in src/pages/meta.js changes, so bump
// that date when you change a page's copy, or the page won't be sent.
//
// Reads the key from the INDEXNOW_KEY environment variable when set, and falls back to the
// public/<32 hex chars>.txt file if INDEXNOW_KEY isn't set. Note that IndexNow keys are served
// publicly at https://www.wardprogram.com/<key>.txt to verify site ownership.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import path from 'node:path';

const SITE_URL = 'https://www.wardprogram.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const TIMEOUT_MS = 15_000;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let options;
try {
  ({ values: options } = parseArgs({
    strict: true,
    options: {
      all: { type: 'boolean', default: false },
      since: { type: 'string' },
      from: { type: 'string' },
      'dry-run': { type: 'boolean', default: false }
    }
  }));
} catch (error) {
  fail(`${error.message}\nUse --all, --since YYYY-MM-DD or --from <commit>, plus --dry-run if you like.`);
}
const { all, since, from, 'dry-run': dryRun } = options;

if ([all, since !== undefined, from !== undefined].filter(Boolean).length !== 1) {
  fail('Pass exactly one of --all, --since YYYY-MM-DD or --from <commit>.');
}
if (since !== undefined && !isDate(since)) {
  fail(`--since must be a real YYYY-MM-DD date, got "${since}".`);
}
if (from !== undefined && !/^[0-9a-f]{7,40}$/.test(from)) {
  fail(`--from must be a commit hash, got "${from}".`);
}

const key = await findKey();
const keyLocation = `${SITE_URL}/${key}.txt`;

// IndexNow rejects the submission if the key file isn't live, so check it first.
const keyResponse = await get(keyLocation);
const liveKey = keyResponse.ok ? (await keyResponse.text()).trim() : null;
if (liveKey !== key) {
  fail(`${keyLocation} doesn't serve the key yet (HTTP ${keyResponse.status}). Deploy it first.`);
}

const sitemap = await liveSitemap();
const urlList = from !== undefined ? await changedSince(from, sitemap) : sitemap.filter((entry) => all || entry.lastmod >= since).map((entry) => entry.loc);

if (urlList.length === 0) {
  console.log(`No pages changed since ${from ?? since}; nothing to send.`);
  process.exit(0);
}

console.log(`${dryRun ? 'Would send' : 'Sending'} ${urlList.length} page(s) to IndexNow:`);
for (const url of urlList) console.log(`  ${url}`);
if (dryRun) process.exit(0);

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key, keyLocation, urlList }),
  signal: AbortSignal.timeout(TIMEOUT_MS)
});

// 200 = received; 202 = received, key check still pending (normal for a new key).
if (response.status === 200 || response.status === 202) {
  console.log(`IndexNow accepted the pages (HTTP ${response.status}).`);
} else {
  fail(`IndexNow answered HTTP ${response.status}: ${await response.text()}`);
}

/** The pages added, removed, or with a new `updated` date between `commit` and the working tree. */
async function changedSince(/** @type {string} */ commit, /** @type {{ loc: string, lastmod: string }[]} */ sitemap) {
  const before = await pagesAt(commit);
  const now = await importPages(root);
  const updatedBefore = new Map(before.map((page) => [page.path, page.updated]));
  const pathsNow = new Set(now.map((page) => page.path));

  const changed = now.filter((page) => updatedBefore.get(page.path) !== page.updated);
  // A removed page is sent too, so search engines recrawl it, see the 404 and drop it.
  const removed = before.filter((page) => !pathsNow.has(page.path));

  // The live sitemap must already show this commit's changes, which proves its deploy (or a
  // newer one) is live on www. A page moved forward may show an even newer date there, if a
  // later deploy updated it again before this run.
  const liveLastmod = new Map(sitemap.map((entry) => [entry.loc, entry.lastmod]));
  for (const page of changed) {
    const live = liveLastmod.get(absolute(page.path));
    const previous = updatedBefore.get(page.path);
    const movedForward = previous === undefined || page.updated > previous;
    if (!(live === page.updated || (movedForward && live !== undefined && live > page.updated))) {
      fail(`The live sitemap shows ${page.path} as updated ${live ?? '(missing)'}, not ${page.updated}. Is this commit's deploy live?`);
    }
  }
  for (const page of removed) {
    if (liveLastmod.has(absolute(page.path))) {
      fail(`The live sitemap still lists removed page ${page.path}. Is this commit's deploy live?`);
    }
  }
  return [...changed, ...removed].map((page) => absolute(page.path));
}

/** The indexable pages as they were at `commit` (none if meta.js didn't exist yet). */
async function pagesAt(/** @type {string} */ commit) {
  const dir = await mkdtemp(path.join(tmpdir(), 'indexnow-'));
  try {
    const tar = path.join(dir, 'src.tar');
    try {
      execFileSync('git', ['archive', '--format=tar', '-o', tar, commit, 'src'], { cwd: root, stdio: 'pipe' });
      execFileSync('tar', ['-xf', tar, '-C', dir], { stdio: 'pipe' });
    } catch (error) {
      fail(`Couldn't read src/ at commit ${commit}: ${String(error.stderr ?? error.message).trim()}`);
    }
    if (!existsSync(path.join(dir, 'src/pages/meta.js'))) return [];
    // The temp dir isn't inside this package, so say the files are ES modules.
    await writeFile(path.join(dir, 'package.json'), '{ "type": "module" }\n');
    return await importPages(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/** @returns {Promise<{ path: string, updated: string }[]>} */
async function importPages(/** @type {string} */ dir) {
  const { indexablePages } = await import(pathToFileURL(path.join(dir, 'src/pages/meta.js')).href);
  return indexablePages.map((/** @type {{ path: string, updated: string }} */ page) => ({ path: page.path, updated: page.updated }));
}

async function liveSitemap() {
  const response = await get(`${SITE_URL}/sitemap.xml`);
  if (!response.ok) {
    fail(`Couldn't fetch the sitemap (HTTP ${response.status}).`);
  }
  const entries = [...(await response.text()).matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    loc: block.match(/<loc>(.*?)<\/loc>/)?.[1] ?? '',
    lastmod: block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? ''
  }));
  if (entries.length === 0) {
    fail('The live sitemap has no pages.');
  }
  for (const entry of entries) {
    if (!entry.loc.startsWith(`${SITE_URL}/`) || !isDate(entry.lastmod)) {
      fail(`The live sitemap has a bad entry: <loc>${entry.loc}</loc> <lastmod>${entry.lastmod}</lastmod>.`);
    }
  }
  return entries;
}

async function findKey() {
  const envKey = process.env.INDEXNOW_KEY?.trim();
  if (envKey) {
    if (!/^[a-zA-Z0-9-]{8,128}$/.test(envKey)) {
      fail('INDEXNOW_KEY must be 8-128 letters, digits, or hyphens (IndexNow key format).');
    }
    return envKey;
  }
  const keyFiles = (await readdir(path.join(root, 'public'))).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  if (keyFiles.length !== 1) {
    fail(`Set INDEXNOW_KEY or provide exactly one public/<32 hex>.txt file (found ${keyFiles.length}).`);
  }
  return keyFiles[0].replace(/\.txt$/, '');
}

function get(/** @type {string} */ url) {
  return fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
}

function absolute(/** @type {string} */ p) {
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`;
}

/** A real calendar date in YYYY-MM-DD form, so string comparison orders dates correctly. */
function isDate(/** @type {string} */ value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** @returns {never} */
function fail(/** @type {string} */ message) {
  console.error(message);
  process.exit(1);
}
