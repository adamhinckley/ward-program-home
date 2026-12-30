# Ward Program: easy, beautiful sacrament meeting programs and ward bulletins

**[Ward Program](https://www.wardprogram.com)** is a web app for making your ward's weekly
sacrament meeting program (or ward bulletin) in a few minutes, for wards and branches of The Church
of Jesus Christ of Latter-day Saints (LDS). Members open a program made for their phones by scanning
a QR code in the chapel. The ward prints the code once and it always opens the current program.
Members don't download an app or log in.

This repository is the source code of the marketing site, **[www.wardprogram.com](https://www.wardprogram.com)**.
The app itself is at [app.wardprogram.com](https://app.wardprogram.com) and lives in a separate,
private repository.

**[Website](https://www.wardprogram.com)** ·
**[Try the program demo](https://app.wardprogram.com/demo/program)** ·
**[Try the editor demo](https://app.wardprogram.com/demo/editor)** ·
**[Pricing](https://www.wardprogram.com/pricing)** ·
**[Articles](https://www.wardprogram.com/articles)**

<p align="center">
  <a href="https://www.wardprogram.com"><img src="public/images/ward-bulletin/digital-ward-bulletin-on-phone.webp" width="260" alt="A digital sacrament meeting program on a phone, with the ward name, date, presiding and conducting leaders, and opening hymn"></a>
  &nbsp;
  <a href="https://www.wardprogram.com"><img src="public/images/program-templates/elegant.webp" width="260" alt="The Elegant ward program template with a picture of the Savior, decorative divider lines, hymns, speakers and a musical number"></a>
  &nbsp;
  <a href="https://www.wardprogram.com"><img src="public/images/program-templates/elegant-dark.webp" width="260" alt="The same ward program template in dark mode"></a>
</p>

## What Ward Program does

A ward clerk, executive secretary, or member of the bishopric fills in the program in a browser.
Members scan a QR code in the chapel or tap a private link to read it on any iPhone or Android phone.

- **Easy to make each week.** Fill in names and hymns, drag blocks into order, and save. Members
  see changes the next time they open the program.
- **Looks good on a phone.** Start from one of six
  [program templates](https://www.wardprogram.com/ward-program-templates) and change anything. Add
  photos and divider lines. Light and dark mode both work.
- **Everything the meeting needs.** Presiding and conducting, hymns with links to the hymn,
  speakers, prayers, musical numbers, ward business, fast and testimony meetings, and baby
  blessings. Announcements and ward contacts each have their own tab.
- **Edit from your phone.** The editor has a [phone layout](https://www.wardprogram.com/edit-ward-program-on-phone)
  for last-minute changes on Sunday morning.
- **Several editors.** Invite other ward leaders to help under the same subscription.
- **Private.** No public directory and no "find your ward" search. Each program lives at an
  unguessable link, and program pages tell search engines not to index them.
  [How privacy works](https://www.wardprogram.com/private-ward-program).

See every feature, the comparison table and the FAQ on the
[Ward Program home page](https://www.wardprogram.com).

## Pricing

**$2.99 a month per ward**, after a **30-day free trial** with no credit card required. One
subscription covers the whole ward and every editor. Members never pay.
[See pricing](https://www.wardprogram.com/pricing), or start a free trial from
[wardprogram.com](https://www.wardprogram.com).

## Guides

- [How to make a sacrament meeting program](https://www.wardprogram.com/how-to-make-a-sacrament-meeting-program):
  the usual order of the meeting, what to put in the program, and how to share it.
- [How to make a digital ward bulletin](https://www.wardprogram.com/digital-ward-bulletin):
  moving your bulletin to phones with a QR code, and keeping it private.
- [Ward bulletin QR code](https://www.wardprogram.com/ward-bulletin-qr-code): one code you print
  once, where to put the sign, and how to test it.
- [How to print your sacrament meeting program](https://www.wardprogram.com/printable-sacrament-meeting-program):
  a short video and steps for printing the same program on one folded sheet, and a free blank Word
  template.
- [Sacrament meeting program templates](https://www.wardprogram.com/ward-program-templates): the six
  templates in the editor, with screenshots, plus divider lines and photos.
- [The redesigned ward program](https://www.wardprogram.com/redesigned-ward-program): what members
  see, and how to set it up.
- [Edit your ward program on your phone](https://www.wardprogram.com/edit-ward-program-on-phone).
- [LDS ward bulletin apps compared](https://www.wardprogram.com/ward-bulletin-alternatives): Ward
  Program, Ward Agenda, WardBullet and eight other options, including the free ones, with sources.
- [What's new in Ward Program](https://www.wardprogram.com/whats-new).

## Get started

Make your ward's first digital sacrament meeting program at
**[www.wardprogram.com](https://www.wardprogram.com)**. The first 30 days are free.

---

## About this repository

The site is built with [Svelte 5](https://svelte.dev), [Vite 7](https://vite.dev) and
[Tailwind CSS 4](https://tailwindcss.com), and hosted on [Vercel](https://vercel.com). Every page is
prerendered to static HTML at build time, so search engines and AI assistants that don't run
JavaScript still get the full content.

### Run it locally

Use Node 24 and **npm** (not pnpm).

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # client build, SSR build, then prerender every page into dist/
npm run preview   # serve dist/
```

| Script            | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm run dev`     | Vite dev server                                                      |
| `npm run build`   | Builds and prerenders the site, sitemap and `llms.txt` into `dist/`  |
| `npm run preview` | Serves the built site                                                |
| `npm run og`      | Regenerates `public/og-image.png` (the social sharing image)         |
| `npm run icons`   | Regenerates the favicons and app icons                               |
| `npm run indexnow`| Sends changed pages to IndexNow (see below)                          |

### Where things live

```
src/content/site.js    Product facts: price, trial, links, summary, key facts, privacy points
src/content/*.js       Copy for each page: FAQ, comparison table, guides, articles
src/pages/meta.js      Every page's path, title, description and `updated` date
src/pages/*.svelte     The pages
src/routes.js          Which page component each path renders, and its file in dist/
src/lib/               Shared components, plus Seo.svelte and schema.js (meta tags and JSON-LD)
scripts/prerender.mjs  Renders each page to HTML and writes sitemap.xml and llms.txt
scripts/indexnow.mjs   Sends changed pages to IndexNow
public/                Static files: images, icons, robots.txt, manifest, IndexNow key
docs/seo-log.md        Search Console and Bing snapshots, and a log of site changes
SEO-MANUAL-STEPS.md    One-time setup steps in Google, Bing and Vercel
```

`src/content/site.js` is the single source of truth for product facts. A fact changed there updates
the pages, the JSON-LD and `llms.txt` on the next build. When the price, trial or features change
in the app, change them here too.

### How the site is built for search

- **Prerendered HTML.** `scripts/prerender.mjs` renders every route with `svelte/server`. The build
  fails if a page doesn't have exactly one `<title>` and one `<h1>`, if an indexable page is missing
  its canonical URL or `og:url`, or if it has a `noindex` tag. It also fails if two pages share a title
  or description, or if the sitemap has an off-site or `/ward/` URL.
- **Canonical URLs** on `https://www.wardprogram.com/…`. `wardprogram.com` redirects to `www`
  (`vercel.json`).
- **Structured data (JSON-LD)** in `src/lib/schema.js`: `Organization`, `WebSite`,
  `SoftwareApplication` / `WebApplication` with an `Offer`, `FAQPage`, `Article` and `BreadcrumbList`.
- **`sitemap.xml`** with a `<lastmod>` from each page's `updated` date in `meta.js`.
- **[`llms.txt`](https://www.wardprogram.com/llms.txt)** so AI assistants can read a plain-text
  summary of the product and every page.
- **`robots.txt`** welcomes all crawlers, including AI search crawlers.
- **IndexNow** tells Bing and other engines about changed pages after each deploy (below).

### Add an article

1. Write the copy in `src/content/<name>.js` and the page in `src/pages/<Name>.svelte`.
2. Add the page to `pages` and `indexablePages` in `src/pages/meta.js`, with `published` and
   `updated` dates.
3. Add the route to `src/routes.js`.
4. Add it to the top of `articles` in `src/content/articles.js`, and to `FOOTER_LINKS` in
   `src/content/site.js` if it belongs in the footer.
5. Add a row to **Changes** in `docs/seo-log.md`.
6. Run `npm run build`: the prerender checks catch a missing title, heading or canonical.

When you change a page's copy, bump its `updated` date in `meta.js`. That date feeds the sitemap and
the "Last updated" line, and it is how IndexNow knows to send the page.

### Deploys

Vercel deploys `main` to production at [www.wardprogram.com](https://www.wardprogram.com). Pull requests get Preview deployments.
Preview builds can point Sign up, Log in and the demos at a different app with `VITE_APP_URL`;
production leaves it unset.

### IndexNow

After a production deploy, `.github/workflows/indexnow.yml` notifies IndexNow (Bing, Yandex, Seznam,
Naver, Yep) of pages whose `updated` date changed in `src/pages/meta.js`.

To run it by hand:

```bash
# Dry run: see which URLs would be sent
npm run indexnow -- --all --dry-run

# Send every URL in the live sitemap
npm run indexnow -- --all

# Send only pages updated on or after a date
npm run indexnow -- --since 2026-12-10
```

By default, IndexNow uses the committed `public/<32-hex>.txt` key file (public by design, since
IndexNow fetches it from the site to verify ownership). You can optionally set `INDEXNOW_KEY` to the
same value in both Vercel (Production, so `scripts/prerender.mjs` writes `dist/<key>.txt`) and GitHub
Actions secrets. See `SEO-MANUAL-STEPS.md` for details.

## About

[Ward Program](https://www.wardprogram.com) is made by [Pull Clear Software](https://pullclear.com). It is not an official website
or product of The Church of Jesus Christ of Latter-day Saints.

[Home page](https://www.wardprogram.com) ·
Questions: [hello@pullclear.com](mailto:hello@pullclear.com) ·
[Privacy Policy](https://www.wardprogram.com/privacy-policy) ·
[Terms of Service](https://www.wardprogram.com/terms)
