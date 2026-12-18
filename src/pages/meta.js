import { PRICE } from '../content/site.js';
import { editorDesktopVideo } from '../content/videos.js';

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
 *   videos?: import('../content/videos.js').Video[],
 *   llmsSummary: string
 * }} PageMeta
 */

/** @type {Record<string, PageMeta>} */
export const pages = {
  home: {
    path: '/',
    title: 'Ward Program — Easy Sacrament Meeting Programs and Ward Bulletins',
    description:
      `Make your LDS ward's sacrament meeting program or ward bulletin in minutes, start from a beautiful template you can change freely, and share it on every phone with a QR code. ${PRICE.display}/mo, ${PRICE.trialDays}-day free trial.`,
    crumb: 'Home',
    updated: '2026-12-17',
    llmsSummary: 'What Ward Program is, features, comparison table, and FAQ.'
  },
  pricing: {
    path: '/pricing',
    title: `Ward Program Pricing — ${PRICE.display}/month per Ward`,
    description:
      `Ward Program costs ${PRICE.display}/month per ward after a ${PRICE.trialDays}-day free trial, no credit card needed. Members view free with no login, and one plan covers every editor.`,
    crumb: 'Pricing',
    updated: '2026-12-17',
    llmsSummary: 'Price, free trial, who pays, multiple editors, and what is included.'
  },
  privacy: {
    path: '/private-ward-program',
    title: 'How Ward Program Keeps Your Ward Program Private',
    description:
      "How Ward Program keeps your sacrament meeting program private: no public directory, unguessable links, no search engine indexing, and HTTPS throughout.",
    crumb: 'Privacy and security',
    updated: '2026-12-17',
    llmsSummary: 'How programs are kept out of public directories and search engines, and what to avoid publishing.'
  },
  alternatives: {
    path: '/ward-bulletin-alternatives',
    title: 'WardBullet Alternative & Ward Bulletin Apps Compared',
    description:
      'Looking for a private WardBullet alternative? Compare WardBullet, Ward Bulletin App, Canva, Google Docs, and Ward Program on privacy, QR codes, and cost.',
    crumb: 'Alternatives',
    updated: '2026-12-10',
    llmsSummary: 'Side-by-side comparison with WardBullet, Ward Bulletin App, Canva, and Google Docs.'
  },
  articles: {
    path: '/articles',
    title: 'Articles — Ward Program',
    description:
      "Guides for putting together your ward's sacrament meeting program, and what's new in Ward Program.",
    crumb: 'Articles',
    updated: '2026-12-15',
    llmsSummary: 'A list of every article: how-to guides and product updates.'
  },
  guide: {
    path: '/how-to-make-a-sacrament-meeting-program',
    title: 'How to Make a Sacrament Meeting Program: Order and Contents',
    description:
      'A guide for ward clerks and executive secretaries: the order of sacrament meeting, what to include in the program, and how to share it with a QR code.',
    crumb: 'How to make a sacrament meeting program',
    published: '2026-11-25',
    updated: '2026-12-10',
    llmsSummary: 'Order of sacrament meeting, what a program includes, privacy tips, and digital sharing.'
  },
  programRedesign: {
    path: '/redesigned-ward-program',
    title: 'The Redesigned Ward Program: Tabs, Cards, and the Divider Block',
    description:
      'What members see in the redesigned sacrament meeting program, and how to set it up with Program Header, Divider blocks, Leaders, and text on the image.',
    crumb: 'The redesigned program',
    published: '2026-11-30',
    updated: '2026-12-15',
    llmsSummary: 'The redesigned member program: tabs, agenda cards, Program Header, Divider blocks, Leaders, and text on the image.'
  },
  phoneEditor: {
    path: '/edit-ward-program-on-phone',
    title: 'Edit Your Ward Program on Your Phone',
    description:
      'The Ward Program editor now has a phone layout: fill in names and hymns, move blocks, preview, and save.',
    crumb: 'Editing on your phone',
    published: '2026-12-12',
    updated: '2026-12-12',
    llmsSummary: 'The phone layout of the program editor: Fill in, Arrange, Preview, and the Save bar.'
  },
  programTemplates: {
    path: '/ward-program-templates',
    title: 'Ward Program Templates: Cards, Lines, and Photos',
    description:
      'Six sacrament meeting program templates to start from and change freely. Divider lines for light and dark mode, and where to put photos. With screenshots.',
    crumb: 'Templates and lines',
    published: '2026-12-15',
    updated: '2026-12-15',
    llmsSummary: 'Program templates (Simple, Sections, Fine lines, Classic, Elegant, Cover photo) as starting points that stay fully editable, Divider lines for light and dark mode, and where to put photos.'
  },
  tour: {
    path: '/ward-program-tour',
    title: 'A Tour of Ward Program: Every Screen, With Screenshots',
    description:
      'A one-minute video of making a program, then every screen in Ward Program and what it does: the editor, templates, sharing, announcements, contacts, Ward Admin, and what members see.',
    crumb: 'Tour of every screen',
    published: '2026-12-15',
    updated: '2026-12-17',
    videos: [editorDesktopVideo],
    llmsSummary: 'A one-minute video of making a program, then a screenshot tour of every screen: sign-up, the Bulletin editor, templates, Preview, Save and Share, Announcements, Contacts, Ward Admin, What\'s new, Contact Us, the phone layout, and the program members see.'
  },
  wardBulletin: {
    path: '/digital-ward-bulletin',
    title: 'Digital Ward Bulletin: Create a Digital Sacrament Meeting Program',
    description:
      'How to create a digital ward bulletin and digital sacrament meeting program for your ward: what to include, QR code sharing on phones, and privacy.',
    crumb: 'How to make a digital ward bulletin',
    published: '2026-12-02',
    updated: '2026-12-10',
    llmsSummary: 'Ward bulletin vs. program, what a bulletin includes, moving it to phones with a QR code, and keeping it private.'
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
  homeProposed: {
    path: '/prototype/home',
    title: 'Ward Program — Easy, Beautiful Sacrament Meeting Programs',
    description: "Make your ward's sacrament meeting program in minutes, pick a template, and share it on every phone with a QR code. $2.99/mo after a 30-day free trial.",
    crumb: 'Home',
    updated: '2026-12-17',
    llmsSummary: 'Prototype.'
  },
  homeVideo: {
    path: '/prototype/home-video',
    title: 'Ward Program — Easy, Beautiful Sacrament Meeting Programs',
    description: 'Prototype, not for production.',
    crumb: 'Home',
    updated: '2026-12-17',
    llmsSummary: 'Prototype.'
  },
  showcase: {
    path: '/prototype/showcase',
    title: 'Prototype: home page showcase options',
    description: 'Prototype, not for production.',
    crumb: 'Prototype',
    updated: '2026-12-17',
    llmsSummary: 'Prototype.'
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
export const indexablePages = [pages.home, pages.pricing, pages.privacy, pages.alternatives, pages.articles, pages.guide, pages.wardBulletin, pages.programRedesign, pages.phoneEditor, pages.programTemplates, pages.tour, pages.privacyPolicy, pages.terms];
