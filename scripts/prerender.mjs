// Renders every page to static HTML after `vite build`, so crawlers and AI assistants that
// don't run JavaScript get the full content. Also writes sitemap.xml and llms.txt from the
// same content modules the pages use, so they can't drift apart.
//
// Usage (see package.json): vite build && vite build --ssr src/entry-server.js --outDir .ssr && node scripts/prerender.mjs
import { access, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'svelte/compiler';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, '.ssr');

const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { routes, indexablePages, comparisonRows } = server;
const { homeFaq, pricingFaq, guideFaq, answerToMarkdown, meetingOrder, HANDBOOK_URL } = server;
const { SITE_URL, BRAND, CREATOR, SUMMARY, KEY_FACTS, LINKS, TAGLINE, PRIVACY_POINTS } = server;
const { videoFiles, COMPARISON_CHECKED } = server;

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
for (const marker of ['<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(marker)) {
    throw new Error(`dist/index.html is missing the ${marker} placeholder`);
  }
}

const absolute = (/** @type {string} */ p) => (p.startsWith('http') ? p : p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`);
const faqSection = (items) => items.flatMap((item) => [`### ${item.question}`, '', answerToMarkdown(item.answer, absolute), '']);

/** Fail the build if a page would ship without the basics crawlers rely on. */
function check(file, html, { indexable, expectedUrl }) {
  const problems = [];
  if ((html.match(/<title>/g) ?? []).length !== 1) problems.push('expected exactly one <title>');
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push('expected exactly one <h1>');
  if (html.includes('<!--app-')) problems.push('placeholder left in output');
  if (indexable) {
    if ((html.match(/<link rel="canonical"/g) ?? []).length !== 1) problems.push('expected exactly one canonical');
    if (!html.includes(`<link rel="canonical" href="${expectedUrl}"`)) {
      problems.push(`missing canonical for ${expectedUrl}`);
    }
    if (!html.includes(`<meta property="og:url" content="${expectedUrl}"`)) {
      problems.push(`missing og:url for ${expectedUrl}`);
    }
    if (/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
      problems.push('indexable page contains robots noindex');
    }
  } else if (!html.includes('<meta name="robots" content="noindex"')) {
    problems.push('missing noindex');
  }

  // A { "@id": ... } on its own points at another node, which must be on the same page.
  const defined = new Set();
  const referenced = new Set();
  const collectIds = (/** @type {any} */ node) => {
    if (Array.isArray(node)) return node.forEach(collectIds);
    if (!node || typeof node !== 'object') return;
    if (node['@id']) (Object.keys(node).length === 1 ? referenced : defined).add(node['@id']);
    Object.values(node).forEach(collectIds);
  };

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (indexable && ldBlocks.length === 0) {
    problems.push('missing JSON-LD script');
  }
  for (const [, json] of ldBlocks) {
    try {
      const parsed = JSON.parse(json);
      collectIds(parsed);
      if (parsed['@context'] !== 'https://schema.org') {
        problems.push('JSON-LD @context must be https://schema.org');
      }
      const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      for (const node of nodes) {
        const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
        if (!node['@type']) problems.push('JSON-LD node missing @type');
        if (types.includes('Article')) {
          for (const field of ['headline', 'datePublished', 'dateModified', 'author']) {
            if (!node[field]) problems.push(`Article JSON-LD missing ${field}`);
          }
        }
        if (types.includes('WebApplication') || types.includes('SoftwareApplication')) {
          for (const field of ['applicationCategory', 'operatingSystem', 'offers', 'description']) {
            if (!node[field]) problems.push(`WebApplication JSON-LD missing ${field}`);
          }
        }
        if (types.includes('FAQPage')) {
          if (!Array.isArray(node.mainEntity) || node.mainEntity.length === 0) {
            problems.push('FAQPage JSON-LD missing mainEntity questions');
          } else {
            const visibleText = html
              .replace(/<script[\s\S]*?<\/script>/gi, ' ')
              .replace(/<style[\s\S]*?<\/style>/gi, ' ')
              .replace(/<[^>]+>/g, '')
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&quot;/g, '"')
              .replace(/&#39;|&#x27;/g, "'")
              .replace(/\s+/g, ' ');
            for (const q of node.mainEntity) {
              const qText = (q?.name ?? '').replace(/\s+/g, ' ').trim();
              const aText = (q?.acceptedAnswer?.text ?? '').replace(/\s+/g, ' ').trim();
              if (!qText || !visibleText.includes(qText)) {
                problems.push(`FAQPage question missing from visible HTML: ${qText}`);
              }
              if (!aText || !visibleText.includes(aText)) {
                problems.push(`FAQPage answer missing from visible HTML for: ${qText}`);
              }
            }
          }
        }
      }
    } catch (error) {
      problems.push(`invalid JSON-LD: ${error.message}`);
    }
  }
  for (const id of referenced) {
    if (!defined.has(id)) problems.push(`JSON-LD points at ${id}, which isn't on the page`);
  }

  if (problems.length) {
    throw new Error(`${file}: ${problems.join('; ')}`);
  }
}

// Two pages with the same title or description compete with each other in search.
for (const field of ['title', 'description']) {
  const seen = new Map();
  for (const page of indexablePages) {
    if (seen.has(page[field])) throw new Error(`${page.path} and ${seen.get(page[field])} have the same ${field}`);
    seen.set(page[field], page.path);
  }
}

for (const route of routes) {
  const indexable = indexablePages.includes(route.meta);
  if (!indexable && route.meta.path !== '/404') {
    throw new Error(`Public route ${route.meta.path} is missing from indexablePages in src/pages/meta.js`);
  }
  const { head, body } = server.renderPage(route.meta.path);
  const html = template.replace('<!--app-head-->', () => head).replace('<!--app-html-->', () => body);
  check(route.file, html, { indexable, expectedUrl: absolute(route.meta.path) });
  await writeFile(path.join(dist, route.file), html);
  console.log(`prerendered ${route.meta.path} -> dist/${route.file}`);
}

// ── Styles: a component's <style> works in `npm run dev` but never reaches these pages ──
for (const file of await readdir(path.join(root, 'src'), { recursive: true })) {
  if (file.endsWith('.svelte') && parse(await readFile(path.join(root, 'src', file), 'utf8'), { modern: true }).css) {
    throw new Error(`src/${file} has a <style> block, which prerendered pages don't get. Move it to src/app.css`);
  }
}

// ── Videos: a page must not ship with a video that isn't there ──
for (const page of indexablePages) {
  for (const video of page.videos ?? []) {
    const { mp4, poster } = videoFiles(video);
    for (const file of [mp4, poster]) {
      if (file.startsWith('http')) continue;
      await access(path.join(dist, file)).catch(() => {
        throw new Error(`${page.path}: ${file} is missing. If the video is kept outside this repo, set its mp4Url in src/content/videos.js`);
      });
    }
  }
}

// ── sitemap.xml ──
const xml = (/** @type {string} */ v) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// A page's videos go in the sitemap too (Google video sitemap extension).
const videoEntries = (/** @type {import('../src/pages/meta.js').PageMeta} */ page) =>
  (page.videos ?? []).map((video) => {
    const files = videoFiles(video);
    return [
      '    <video:video>',
      `      <video:thumbnail_loc>${absolute(files.poster)}</video:thumbnail_loc>`,
      `      <video:title>${xml(video.name)}</video:title>`,
      `      <video:description>${xml(video.description)}</video:description>`,
      `      <video:content_loc>${absolute(files.mp4)}</video:content_loc>`,
      `      <video:duration>${video.seconds}</video:duration>`,
      `      <video:publication_date>${video.uploadDate}T00:00:00-07:00</video:publication_date>`,
      '    </video:video>'
    ].join('\n');
  });
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
  ...indexablePages.map((page) =>
    ['  <url>', `    <loc>${absolute(page.path)}</loc>`, `    <lastmod>${page.updated}</lastmod>`, ...videoEntries(page), '  </url>'].join('\n')
  ),
  '</urlset>',
  ''
].join('\n');
// Ward programs live on the app's domain and must never be listed here.
const offSite = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]).filter((url) => !url.startsWith(`${SITE_URL}/`) || url.includes('/ward/'));
if (offSite.length) throw new Error(`sitemap.xml lists pages that aren't marketing pages: ${offSite.join(', ')}`);
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);
console.log('wrote dist/sitemap.xml');

// ── llms.txt (https://llmstxt.org) ──
const yesNo = (/** @type {boolean | null} */ v, yes, no, unknown = 'varies') => (v === true ? yes : v === false ? no : unknown);
const llms = [
  `# ${BRAND}`,
  '',
  `> ${TAGLINE}. ${SUMMARY}`,
  '',
  '## Key facts',
  '',
  ...KEY_FACTS.map((fact) => `- ${fact}`),
  '',
  '## Pages',
  '',
  ...indexablePages.map((page) => `- [${page.title}](${absolute(page.path)}): ${page.llmsSummary}`),
  '',
  '## Try it',
  '',
  `- [Start a free trial](${LINKS.signUp}): create an account; no credit card required.`,
  `- [Program demo](${LINKS.programDemo}): what members see on their phones.`,
  `- [Editor demo](${LINKS.editorDemo}): the editor ward leaders use.`,
  '',
  `## How it compares (checked ${COMPARISON_CHECKED})`,
  '',
  ...comparisonRows.map(
    (row) =>
      `- ${row.name}: cost: ${row.cost}; run by: ${row.runBy}; QR code: ${yesNo(row.hasQr, 'yes', 'no', 'not mentioned')}; app to read it: ${yesNo(row.noApp, 'not needed', 'required', 'not mentioned')}; prints paper programs: ${yesNo(row.prints, 'yes', 'no', 'not mentioned')}; public ward search: ${row.wardSearch}. Best for: ${row.bestFor}.`
  ),
  '',
  '## Privacy',
  '',
  ...PRIVACY_POINTS.map(([lead, detail]) => `- ${lead}: ${detail}`),
  '',
  '## Frequently asked questions',
  '',
  ...faqSection(homeFaq),
  '## Pricing questions',
  '',
  ...faqSection(pricingFaq),
  '## The usual order of sacrament meeting',
  '',
  `Most wards follow this order, which reflects chapter 29 of the General Handbook (${HANDBOOK_URL}). The bishopric decides the details.`,
  '',
  ...meetingOrder.map(([step, detail], i) => `${i + 1}. ${step}: ${detail}`),
  '',
  '## Sacrament meeting program questions',
  '',
  ...faqSection(guideFaq),
  '## About',
  '',
  `${BRAND} is made by ${CREATOR.name} (${CREATOR.url}). It is not an official website or product of The Church of Jesus Christ of Latter-day Saints.`,
  '',
  `${BRAND} is the web app at wardprogram.com. It has no App Store or Google Play listing, and app-store apps with similar names are made by other developers and are not connected to it.`,
  ''
].join('\n');
await writeFile(path.join(dist, 'llms.txt'), llms);
console.log('wrote dist/llms.txt');

// ── IndexNow key file (optional build-time generation from INDEXNOW_KEY env var) ──
const indexNowKey = process.env.INDEXNOW_KEY?.trim();
if (indexNowKey) {
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(indexNowKey)) {
    throw new Error('INDEXNOW_KEY must be 8-128 letters, digits, or hyphens.');
  }
  await writeFile(path.join(dist, `${indexNowKey}.txt`), indexNowKey);
  console.log(`wrote dist/${indexNowKey}.txt`);
}

await rm(ssrDir, { recursive: true, force: true });
