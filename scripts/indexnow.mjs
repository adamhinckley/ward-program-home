// Tells Bing (and the other IndexNow search engines: Yandex, Seznam, Naver, Yep) which pages
// changed, so they recrawl them in minutes instead of waiting for the next sitemap visit.
// https://www.indexnow.org/documentation
//
// It reads the LIVE sitemap, so run it after a production deploy, not during the build.
// The GitHub Action in .github/workflows/indexnow.yml does that for every production deploy.
//
// Usage:
//   node scripts/indexnow.mjs --since 2026-11-28   pages whose <lastmod> is on or after that date
//   node scripts/indexnow.mjs --all                every page in the sitemap
//   add --dry-run to print the URLs without sending them
//
// A page's <lastmod> is its `updated` date in src/pages/meta.js, so bump that date when you
// change a page's copy, or the page won't be sent.
//
// The key is the public/<32 hex chars>.txt file. It isn't a secret: IndexNow checks that the
// file is served from the site to prove we own it.
import { readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SITE_URL = 'https://www.wardprogram.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const all = args.includes('--all');
const sinceIndex = args.indexOf('--since');
const since = sinceIndex === -1 ? null : args[sinceIndex + 1];

if (all === Boolean(since)) {
  fail('Pass either --all or --since YYYY-MM-DD.');
}
if (since && !/^\d{4}-\d{2}-\d{2}$/.test(since)) {
  fail(`--since must be a YYYY-MM-DD date, got "${since}".`);
}

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const keyFiles = (await readdir(publicDir)).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (keyFiles.length !== 1) {
  fail(`Expected exactly one IndexNow key file (public/<32 hex>.txt), found ${keyFiles.length}.`);
}
const key = keyFiles[0].replace(/\.txt$/, '');
const keyLocation = `${SITE_URL}/${key}.txt`;

// IndexNow rejects the submission if the key file isn't live, so check it first.
const keyResponse = await fetch(keyLocation);
const liveKey = keyResponse.ok ? (await keyResponse.text()).trim() : null;
if (liveKey !== key) {
  fail(`${keyLocation} doesn't serve the key yet (HTTP ${keyResponse.status}). Deploy it first.`);
}

const sitemapResponse = await fetch(`${SITE_URL}/sitemap.xml`);
if (!sitemapResponse.ok) {
  fail(`Couldn't fetch the sitemap (HTTP ${sitemapResponse.status}).`);
}
const sitemap = await sitemapResponse.text();
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
  loc: block.match(/<loc>(.*?)<\/loc>/)?.[1],
  lastmod: block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]
}));
if (entries.length === 0 || entries.some((entry) => !entry.loc?.startsWith(`${SITE_URL}/`))) {
  fail('The sitemap has no pages, or a page outside the site.');
}

// <lastmod> is a YYYY-MM-DD date, so string comparison orders it correctly.
const urlList = entries.filter((entry) => all || (entry.lastmod ?? '') >= since).map((entry) => entry.loc);

if (urlList.length === 0) {
  console.log(`No pages changed since ${since}; nothing to send.`);
  process.exit(0);
}

console.log(`${dryRun ? 'Would send' : 'Sending'} ${urlList.length} page(s) to IndexNow:`);
for (const url of urlList) console.log(`  ${url}`);
if (dryRun) process.exit(0);

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key, keyLocation, urlList })
});

// 200 = received; 202 = received, key check still pending (normal for a new key).
if (response.status === 200 || response.status === 202) {
  console.log(`IndexNow accepted the pages (HTTP ${response.status}).`);
} else {
  fail(`IndexNow answered HTTP ${response.status}: ${await response.text()}`);
}

/** @param {string} message */
function fail(message) {
  console.error(message);
  process.exit(1);
}
