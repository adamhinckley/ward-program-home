import { PRICE } from './site.js';

// Claims about other products must be checkable on their own public sites or app store listings, and each row links to
// the pages it came from (`sources`). Re-check every row and bump COMPARISON_CHECKED together.
// `true` / `false` are what the product's own site says; `null` means it doesn't say.
// `runBy` is who the product's own site or app store listing says is behind it, or 'Not stated'.
// Say where another tool is the better choice, and never guess why a tool is free or how it's doing.
//
// Not re-checked on COMPARISON_CHECKED: Ward Bulletin App's "Create QR Code" tool is inside its
// editor and was last seen 2026-11-25 (the page says so).
export const COMPARISON_CHECKED = '2026-12-28';

/**
 * @typedef {{
 *   name: string,
 *   link: string | null,
 *   cost: string,
 *   runBy: string,
 *   hasQr: boolean | null,
 *   noApp: boolean | null,
 *   prints: boolean | null,
 *   wardSearch: string,
 *   wardSearchWhy?: string,
 *   bestFor: string,
 *   sources: { href: string, label: string }[],
 *   featured: boolean
 * }} ComparisonRow
 */

/** @type {ComparisonRow[]} */
export const comparisonRows = [
  {
    name: 'Ward Program',
    link: null,
    cost: `${PRICE.display}/mo per ward after a ${PRICE.trialDays}-day free trial`,
    runBy: 'Pull Clear Software, paid for by the wards that use it',
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'No',
    wardSearchWhy: '/why-no-ward-search',
    bestFor: 'A program that looks good on phones and paper, is easy to make, and keeps getting better',
    sources: [{ href: '/pricing', label: 'Pricing' }, { href: '/private-ward-program', label: 'Privacy' }],
    featured: true
  },
  {
    name: 'Ward Agenda',
    link: 'https://wardagenda.com/',
    cost: 'Free',
    runBy: 'A former ward clerk, as a free service',
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'Its home page lists wards by name; it asks search engines not to list programs',
    bestFor: 'The program plus speaker history, bishopric agendas, and appointments',
    sources: [
      { href: 'https://wardagenda.com/', label: 'Home page' },
      { href: 'https://wardagenda.com/about', label: 'About' },
      { href: 'https://wardagenda.com/ward-bulletin-qr-code', label: 'QR code page' }
    ],
    featured: false
  },
  {
    name: 'WardBullet',
    link: 'https://www.wardbullet.com/',
    cost: 'Free',
    runBy: 'A retired software developer, as a personal project',
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'Yes, "Find Ward"',
    bestFor: 'Programs for any meeting, with an optional phone app',
    sources: [
      { href: 'https://www.wardbullet.com/', label: 'Home page' },
      { href: 'https://www.wardbullet.com/about', label: "How it's free" },
      { href: 'https://www.wardbullet.com/faqs', label: 'FAQ' }
    ],
    featured: false
  },
  {
    name: 'WardBulletin',
    link: 'https://wardbulletin.com/',
    cost: 'Free',
    runBy: "One person, who built it for their wife's calling",
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'None mentioned',
    bestFor: 'Folded paper bulletins, and announcements sent in by members',
    sources: [
      { href: 'https://wardbulletin.com/about', label: 'About' },
      { href: 'https://wardbulletin.com/how-to-use', label: 'How to use' }
    ],
    featured: false
  },
  {
    name: 'Ward Bulletin App',
    link: 'https://wardbulletin.app/home',
    cost: 'Free',
    runBy: 'Alan Bird',
    hasQr: true,
    noApp: true,
    prints: null,
    wardSearch: 'Yes, "Find Bulletin"',
    bestFor: 'Ward and stake bulletins members can look up themselves',
    sources: [{ href: 'https://wardbulletin.app/home', label: 'Home page' }],
    featured: false
  },
  {
    name: 'Sacrament Meeting Program LDS',
    link: 'https://apps.apple.com/us/app/sacrament-meeting-program-lds/id1339829908',
    cost: 'Free',
    runBy: 'Latter-day Apps. Last updated August 2020',
    hasQr: true,
    noApp: null,
    prints: true,
    wardSearch: 'None mentioned',
    bestFor: 'An app that makes both a paper program and one for phones',
    sources: [{ href: 'https://apps.apple.com/us/app/sacrament-meeting-program-lds/id1339829908', label: 'App Store listing' }],
    featured: false
  },
  {
    name: 'Our Program',
    link: 'https://www.ourprogram.app/',
    cost: 'Free, by invitation',
    runBy: 'Not stated',
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'None mentioned',
    bestFor: 'A printed booklet, a phone page, and a conducting sheet from one program',
    sources: [{ href: 'https://www.ourprogram.app/', label: 'Home page' }],
    featured: false
  },
  {
    name: 'WardKit',
    link: 'https://wardkit.app/',
    cost: '"Free as we grow"',
    runBy: 'CoursePlusPlus LLC',
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'None mentioned',
    bestFor: 'The program plus conducting scripts, sign-up sheets, and notes',
    sources: [{ href: 'https://wardkit.app/', label: 'Home page' }, { href: 'https://wardkit.app/features/programs/', label: 'Programs page' }],
    featured: false
  },
  {
    name: 'Ward Desk',
    link: 'https://weakthings.com/pages/about-ward-desk',
    cost: 'Free for wards that join now',
    runBy: 'Weak Things, LLC',
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'None mentioned',
    bestFor: 'Planning speakers and sharing work across callings',
    sources: [{ href: 'https://weakthings.com/pages/about-ward-desk', label: 'About' }],
    featured: false
  },
  {
    name: 'Canva',
    link: 'https://www.canva.com/qr-code-generator/',
    cost: 'Free, paid plans available',
    runBy: 'Canva',
    hasQr: true,
    noApp: true,
    prints: true,
    wardSearch: 'No',
    bestFor: 'Full design control over a printed program',
    sources: [
      { href: 'https://www.canva.com/qr-code-generator/', label: 'QR codes' },
      { href: 'https://apps.apple.com/us/app/id897446215', label: 'App Store listing' }
    ],
    featured: false
  },
  {
    name: 'Google Docs',
    link: 'https://workspace.google.com/products/docs/',
    cost: 'Free, paid plans available',
    runBy: 'Google',
    hasQr: null,
    noApp: true,
    prints: true,
    wardSearch: 'No',
    bestFor: 'A plain document you already know how to use',
    sources: [
      { href: 'https://workspace.google.com/products/docs/', label: 'Product page' },
      { href: 'https://apps.apple.com/us/app/google-docs/id842842640', label: 'App Store listing' }
    ],
    featured: false
  }
];

/** The rows in the home page's shorter table. */
export const HOME_ROWS = ['Ward Program', 'Ward Agenda', 'WardBullet', 'WardBulletin', 'Canva'];
