import { PRICE } from '../content/site.js';
import { editorDesktopVideo, printVideo } from '../content/videos.js';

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
    title: 'Ward Bulletin & Sacrament Meeting Program App | Ward Program',
    description:
      `Make your LDS ward bulletin once. Members open it on their phones with a QR code, and it prints on a folded sheet too. Free for ${PRICE.trialDays} days, then ${PRICE.display}/mo.`,
    crumb: 'Home',
    updated: '2026-12-31',
    llmsSummary: 'What Ward Program is, how the one permanent QR code works, features, price, comparison table, and FAQ.'
  },
  pricing: {
    path: '/pricing',
    title: `Ward Program Pricing: ${PRICE.display} a Month per Ward, ${PRICE.trialDays} Days Free`,
    description:
      `Ward Program costs ${PRICE.display}/month per ward after a ${PRICE.trialDays}-day free trial, no credit card needed. Members view free with no login, and one plan covers every editor.`,
    crumb: 'Pricing',
    updated: '2026-12-29',
    llmsSummary: 'Price, free trial, who pays, multiple editors, and what is included.'
  },
  privacy: {
    path: '/private-ward-program',
    title: "Who Can See Your Ward's Sacrament Meeting Program?",
    description:
      "How Ward Program keeps your sacrament meeting program private: no public directory, unguessable links, no search engine indexing, and HTTPS throughout.",
    crumb: 'Privacy and security',
    updated: '2026-12-31',
    llmsSummary: 'Who can see a program, how programs are kept out of public directories and search engines, what is counted, and what to avoid publishing.'
  },
  alternatives: {
    path: '/ward-bulletin-alternatives',
    title: 'LDS Ward Bulletin Apps Compared: Ward Agenda, WardBullet & More',
    description:
      'Eleven LDS ward bulletin apps and tools compared: cost, who runs them, QR codes, printing, and privacy. What $2.99 a month gets you, and when free is enough.',
    crumb: 'Ward bulletin apps compared',
    updated: '2026-12-29',
    llmsSummary: 'Side-by-side comparison of Ward Program, Ward Agenda, WardBullet, WardBulletin, Ward Bulletin App, Sacrament Meeting Program LDS, Our Program, WardKit, Ward Desk, Canva, and Google Docs, with sources, the date checked, and when each is the better choice.'
  },
  articles: {
    path: '/articles',
    title: 'Guides for Your Sacrament Meeting Program | Ward Program',
    description:
      "Guides for putting together your ward's sacrament meeting program, and what's new in Ward Program.",
    crumb: 'Guides',
    updated: '2026-12-31',
    llmsSummary: 'A list of every article: how-to guides and product updates.'
  },
  guide: {
    path: '/how-to-make-a-sacrament-meeting-program',
    title: 'How to Make a Sacrament Meeting Program: Order and Contents',
    description:
      'A guide for ward clerks and executive secretaries: the order of sacrament meeting, what to include in the program, and how to share it with a QR code.',
    crumb: 'How to make a sacrament meeting program',
    published: '2026-11-25',
    updated: '2026-12-29',
    llmsSummary: 'Order of sacrament meeting, what a program includes, privacy tips, and digital sharing.'
  },
  programRedesign: {
    path: '/redesigned-ward-program',
    title: 'The Redesigned Ward Program: Tabs, Cards, and the Divider Block',
    description:
      'What members see in the redesigned sacrament meeting program, and how to set it up with Program Header, Divider blocks, Leaders, and text on the image.',
    crumb: 'The redesigned program',
    published: '2026-11-30',
    updated: '2026-12-29',
    llmsSummary: 'The redesigned member program: tabs, agenda cards, Program Header, Divider blocks, Leaders, and text on the image.'
  },
  phoneEditor: {
    path: '/edit-ward-program-on-phone',
    title: 'Edit Your Ward Program on Your Phone',
    description:
      'The Ward Program editor now has a phone layout: fill in names and hymns, move blocks, preview, and save.',
    crumb: 'Editing on your phone',
    published: '2026-12-12',
    updated: '2026-12-29',
    llmsSummary: 'The phone layout of the program editor: Fill in, Arrange, Preview, and the Save bar.'
  },
  programTemplates: {
    path: '/ward-program-templates',
    title: 'LDS Sacrament Meeting Program Templates You Edit Online',
    description:
      'Six LDS sacrament meeting program templates you fill in online. Switch any week without retyping a name. Try all six in the demo, no sign-up needed.',
    crumb: 'Program templates',
    published: '2026-12-15',
    updated: '2026-12-29',
    llmsSummary: 'The six sacrament meeting program templates built into the Ward Program editor (Simple, Sections, Fine lines, Classic, Elegant, Cover photo): how to pick one, switch without retyping, and try them in the demo without an account. Also Divider lines for light and dark mode, and where to put photos.'
  },
  tour: {
    path: '/ward-program-tour',
    title: 'A Tour of Ward Program: Every Screen, With Screenshots',
    description:
      'A one-minute video of making a program, then every screen in Ward Program and what it does: the editor, templates, sharing, announcements, contacts, Ward Admin, and what members see.',
    crumb: 'Tour of every screen',
    published: '2026-12-15',
    updated: '2026-12-29',
    videos: [editorDesktopVideo],
    llmsSummary: 'A one-minute video of making a program, then a screenshot tour of every screen: sign-up, the Bulletin editor, templates, Preview, Save and Share, Announcements, Contacts, Ward Admin, What\'s new, Contact Us, the phone layout, and the program members see.'
  },
  wardBulletin: {
    path: '/digital-ward-bulletin',
    title: 'Digital Ward Bulletin: Put Your LDS Program on Every Phone',
    description:
      'How to make a digital ward bulletin your LDS ward opens with one QR code: what to put in it, how to set it up, what it costs, and how to keep it private.',
    crumb: 'How to make a digital ward bulletin',
    published: '2026-12-02',
    updated: '2026-12-29',
    llmsSummary: 'Ward bulletin vs. program, what a bulletin includes, moving it to phones with a QR code, and keeping it private.'
  },
  qrCode: {
    path: '/ward-bulletin-qr-code',
    title: 'LDS Ward Bulletin QR Code: Print It Once, Use It Every Week',
    description:
      'Make a QR code for your LDS ward bulletin that never needs reprinting: what to check first, what to put on the sign, how big to print it, and where.',
    crumb: 'Ward bulletin QR code',
    published: '2026-12-28',
    updated: '2026-12-29',
    llmsSummary: 'Why one QR code can open every week\'s bulletin, how to get one from Ward Program, sign size and placement, and testing it.'
  },
  printable: {
    path: '/printable-sacrament-meeting-program',
    title: 'How to Print a Sacrament Meeting Program or Ward Bulletin',
    description:
      'A short video and steps with pictures: print your ward bulletin on one folded sheet, make a long one fit, and add the QR code. Plus a free Word template.',
    crumb: 'Print your program',
    videos: [printVideo],
    published: '2026-12-29',
    updated: '2026-12-29',
    llmsSummary: 'How Ward Program prints the program members see on their phones on one folded letter-size sheet (front: picture, ward name, date; inside: agenda and announcements; back: contacts and QR code), a two-minute video and nine steps with screenshots (make it fit, leave off pictures, shorten announcements for paper only, QR code, long programs, two-sided flip on short edge, PDF), and a free blank Word template with the same layout.'
  },
  whatsNew: {
    path: '/whats-new',
    title: "What's New in Ward Program: Recent Updates",
    description:
      'A dated list of changes to Ward Program: paper programs, templates, the phone editor, the redesigned member program, new hymns, and more.',
    crumb: "What's new",
    updated: '2026-12-29',
    llmsSummary: 'Dated changelog of product updates since 2024.'
  },
  noWardSearch: {
    path: '/why-no-ward-search',
    title: "Why You Can't Search for a Ward's Bulletin on Ward Program",
    description:
      "Why Ward Program has no public ward search: keeping members safe, the Church's private ward directories, and asking before you list a phone number.",
    crumb: 'Why there is no ward search',
    published: '2026-12-31',
    updated: '2026-12-31',
    llmsSummary: "Why Ward Program will never have a public ward search or directory: people who wish Latter-day Saints harm (such as the 2025 attack on a meetinghouse in Grand Blanc Township, Michigan), the Church keeping ward directories private (General Handbook 38.8.14), how programs stay unlisted, asking permission before listing anyone's phone number, and how visitors find a ward's program."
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
export const indexablePages = [pages.home, pages.pricing, pages.privacy, pages.noWardSearch, pages.alternatives, pages.articles, pages.guide, pages.printable, pages.wardBulletin, pages.qrCode, pages.programRedesign, pages.phoneEditor, pages.programTemplates, pages.tour, pages.whatsNew, pages.privacyPolicy, pages.terms];
