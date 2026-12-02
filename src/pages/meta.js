import { PRICE } from '../content/site.js';

// Page metadata, kept apart from the components so the build scripts (sitemap, llms.txt)
// can read it without loading Svelte.
// `updated` is the date the page's content last changed in a meaningful way: it feeds the
// sitemap's <lastmod> and the "Last updated" line, so bump it when you edit a page's copy.
// After a production deploy, pages with a newer `updated` are sent to Bing via IndexNow
// (scripts/indexnow.mjs); a page whose date isn't bumped isn't sent.

/**
 * @typedef {{
 *   path: string,
 *   title: string,
 *   description: string,
 *   crumb: string,
 *   updated: string,
 *   published?: string,
 *   llmsSummary: string
 * }} PageMeta
 */

/** @type {Record<string, PageMeta>} */
export const pages = {
  home: {
    path: '/',
    title: 'Ward Program — Private Sacrament Meeting Programs for LDS Wards',
    description:
      `Private weekly sacrament meeting programs for Latter-day Saint wards. No public listing, no app download, QR code sharing. ${PRICE.display}/month per ward, ${PRICE.trialDays}-day free trial.`,
    crumb: 'Home',
    updated: '2026-12-02',
    llmsSummary: 'What Ward Program is, features, comparison table, and FAQ.'
  },
  pricing: {
    path: '/pricing',
    title: `Ward Program Pricing — ${PRICE.display}/month per Ward`,
    description:
      `Ward Program costs ${PRICE.display}/month per ward after a ${PRICE.trialDays}-day free trial, no credit card needed. Members view free with no login, and one plan covers every editor.`,
    crumb: 'Pricing',
    updated: '2026-11-25',
    llmsSummary: 'Price, free trial, who pays, multiple editors, and what is included.'
  },
  privacy: {
    path: '/private-ward-program',
    title: 'How Ward Program Keeps Your Ward Program Private',
    description:
      "How Ward Program keeps your sacrament meeting program private: no public directory, unguessable links, no search engine indexing, and HTTPS throughout.",
    crumb: 'Privacy and security',
    updated: '2026-11-30',
    llmsSummary: 'How programs are kept out of public directories and search engines, and what to avoid publishing.'
  },
  alternatives: {
    path: '/ward-bulletin-alternatives',
    title: 'WardBullet and Ward Bulletin App Alternatives (Private)',
    description:
      'WardBullet, Ward Bulletin App, Canva, Google Docs, and Ward Program compared for sacrament meeting programs: privacy, QR codes, app downloads, and cost.',
    crumb: 'Alternatives',
    updated: '2026-11-25',
    llmsSummary: 'Side-by-side comparison with WardBullet, Ward Bulletin App, Canva, and Google Docs.'
  },
  articles: {
    path: '/articles',
    title: 'Articles — Ward Program',
    description:
      "Guides for putting together your ward's sacrament meeting program, and what's new in Ward Program.",
    crumb: 'Articles',
    updated: '2026-12-02',
    llmsSummary: 'A list of every article: how-to guides and product updates.'
  },
  guide: {
    path: '/how-to-make-a-sacrament-meeting-program',
    title: 'How to Make a Sacrament Meeting Program: Order and Contents',
    description:
      'A guide for ward clerks and executive secretaries: the order of sacrament meeting, what to include in the program, and how to share it with a QR code.',
    crumb: 'How to make a sacrament meeting program',
    published: '2026-11-25',
    updated: '2026-11-25',
    llmsSummary: 'Order of sacrament meeting, what a program includes, privacy tips, and digital sharing.'
  },
  programRedesign: {
    path: '/redesigned-ward-program',
    title: 'The Redesigned Ward Program: Tabs, Cards, and the Gap Block',
    description:
      'What members see in the redesigned sacrament meeting program, and how to set it up with Program Header, Gap blocks, Leaders, and text on the image.',
    crumb: 'The redesigned program',
    published: '2026-11-30',
    updated: '2026-12-01',
    llmsSummary: 'The redesigned member program (rolling out to wards gradually): tabs, agenda cards, Program Header, Gap blocks, Leaders, and text on the image.'
  },
  examplePrograms: {
    path: '/example-ward-programs',
    title: 'Example Ward Programs from 17 Latter-day Saint YouTube Channels',
    description:
      'Made-up sacrament meeting programs for Ward Radio, FAIR, Saints Unscripted, Don’t Miss This, and more. Open any of them to see what members see on their phones.',
    crumb: 'Example programs',
    published: '2026-12-02',
    updated: '2026-12-02',
    llmsSummary: 'Example programs, just for fun, for 17 Latter-day Saint YouTube channels, each one live in Ward Program, with links to the channels.'
  },
  privacyPolicy: {
    path: '/privacy-policy',
    title: 'Privacy Policy — Ward Program',
    description:
      'What information Ward Program collects, how it is used and shared, how long it is kept, and how to access or delete it.',
    crumb: 'Privacy Policy',
    updated: '2026-11-30',
    llmsSummary: 'Privacy Policy: data collected, service providers, retention, cookieless analytics, and privacy rights.'
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service — Ward Program',
    description:
      'The terms for using Ward Program: accounts, the free trial, monthly billing and cancellation, your content, acceptable use, and liability.',
    crumb: 'Terms of Service',
    updated: '2026-11-26',
    llmsSummary: 'Terms of Service: accounts, trial, billing, cancellation and refunds, content, acceptable use.'
  },
  notFound: {
    path: '/404',
    title: 'Page not found — Ward Program',
    description: 'This page does not exist. Go back to the Ward Program home page.',
    crumb: 'Not found',
    updated: '2026-11-25',
    llmsSummary: ''
  }
};

/** Pages that belong in the sitemap and llms.txt, in display order. */
export const indexablePages = [pages.home, pages.pricing, pages.privacy, pages.alternatives, pages.articles, pages.guide, pages.programRedesign, pages.examplePrograms, pages.privacyPolicy, pages.terms];
