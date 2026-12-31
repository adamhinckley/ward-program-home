// Single source of truth for facts that appear on the page, in JSON-LD, and in llms.txt.
// Change a fact here and every surface that mentions it updates on the next build.

export const SITE_URL = 'https://www.wardprogram.com';
// The app that Sign up, Log in and the demos open. The dev site's build points them at the dev app with
// VITE_APP_URL (set for Preview in Vercel); production leaves it unset. `?.` because
// scripts/generate-og-image.mjs imports this file in plain Node, outside Vite. A value that isn't an
// http(s) URL fails the build rather than shipping broken links.
const appUrlOverride = import.meta.env?.VITE_APP_URL?.trim();
if (appUrlOverride && !/^https?:\/\/[^/\s]+/i.test(appUrlOverride)) {
  throw new Error(`VITE_APP_URL must be an http(s) URL, got ${JSON.stringify(appUrlOverride)}`);
}
export const APP_URL = (appUrlOverride || 'https://app.wardprogram.com').replace(/\/+$/, '');

export const BRAND = 'Ward Program';
// Matches the Organization entity pullclear.com publishes in its own JSON-LD, so search engines merge them.
export const CREATOR = {
  name: 'Pull Clear Software',
  schemaName: 'Pull Clear',
  url: 'https://pullclear.com',
  schemaId: 'https://pullclear.com/#organization'
};

export const OWNER = {
  name: 'Adam Hinckley',
  url: 'https://www.linkedin.com/in/adamhinckley'
};

// Facts the Privacy Policy and Terms rely on. Changing any of these changes a legal promise:
// update that page's LEGAL.*Effective date and its `updated` date in meta.js (and email ward owners
// if the change is material).
export const LEGAL = {
  entity: 'Pull Clear Software, LLC',
  state: 'Alabama',
  email: 'hello@pullclear.com',
  privacyEffective: '2026-11-30',
  termsEffective: '2026-11-26',
  minAge: 18,
  inactiveRetentionMonths: 12,
  supportRetentionMonths: 24,
  backupDays: 30,
  responseDays: 30,
  priceNoticeDays: 30
};

export const PRICE = {
  amount: '2.99',
  currency: 'USD',
  display: '$2.99',
  period: 'month',
  trialDays: 30
};

export const LINKS = {
  signUp: `${APP_URL}/sign-up`,
  login: `${APP_URL}/login`,
  programDemo: `${APP_URL}/demo/program`,
  editorDemo: `${APP_URL}/demo/editor`
};

export const TAGLINE = 'Easy, beautiful sacrament meeting programs and ward bulletins for wards of The Church of Jesus Christ of Latter-day Saints';

// One-paragraph definition, written to be quotable on its own.
export const SUMMARY =
  `${BRAND} is a web app for making your ward's weekly sacrament meeting program (or ward bulletin), for wards and branches of The Church of Jesus Christ of Latter-day Saints (LDS). ` +
  `A ward clerk, executive secretary, or bishopric member fills in names and hymns on a computer or phone and starts from a template they can change freely. ` +
  `The ward prints one QR code once: it stays the same every week and always opens the current program. ` +
  `Members scan it, or tap a private link, and read the program in any mobile browser, with no app and no login. ` +
  `The same program also prints on one folded sheet for anyone who prefers paper. ` +
  `There is no public directory of wards, and program pages tell search engines not to index them. ` +
  `The ward pays ${PRICE.display} per ${PRICE.period} (one subscription for the whole ward, never per member) after a ${PRICE.trialDays}-day free trial with no credit card required. ` +
  `${BRAND} is made by ${CREATOR.name} and is not an official product of The Church of Jesus Christ of Latter-day Saints.`;

export const KEY_FACTS = [
  'One permanent QR code: the code and link stay the same every week and always open the current program, so a ward prints the code once.',
  'Editing: drag-and-drop sections for the date, callings and names, hymns (number, title, link), musical numbers, and images, so a ward can add anything its meeting needs (fast and testimony meetings, baby blessings, ward business, a Primary or Christmas program). Edit on a computer or a phone. Announcements and ward contacts have their own tabs. Changes appear for members as soon as they are saved.',
  "Templates: six starting looks (Simple, Sections, Fine lines, Classic, Elegant, Cover photo), each fully editable, with the ward's photo. Members can switch to dark mode.",
  'Members need no app, account, or login. The program opens in the browser on any iPhone or Android phone.',
  'Sharing: a QR code to download and print for the chapel, plus a private link. Each program lives at an unguessable address.',
  'Paper: the same program prints on one letter-size sheet, both sides, folded in half, with nothing retyped: picture, ward name, and date on the front, agenda and announcements inside, contacts and the QR code on the back. Editors see it before printing, can leave things off or shorten an announcement for paper only, and can download a PDF.',
  'A free blank Word template with the same folded layout is on the website.',
  `Price: ${PRICE.display} per ${PRICE.period} per ward. One subscription covers the whole ward and every editor; members never pay.`,
  `Free trial: ${PRICE.trialDays} days, no credit card required.`,
  'Privacy: programs are never listed in a public directory, and every program page tells search engines not to index it.',
  'Multiple editors: invite other ward leaders to help edit under the same subscription.',
  `The ward's trial or subscription keeps its program online. If it ends, the program page says it isn't available. The ward's program is kept for ${LEGAL.inactiveRetentionMonths} months, and the same QR code works again once the ward subscribes.`,
  `Made by ${CREATOR.name} (${CREATOR.url}). Not an official website or product of The Church of Jesus Christ of Latter-day Saints.`
];

/** How privacy works: [lead-in, detail]. Shown on /private-ward-program and in llms.txt. */
export const PRIVACY_POINTS = [
  ['No public directory', 'There is no "find your ward" search. Nobody can browse or look up wards on Ward Program.'],
  ['Unguessable links', "Each ward's program lives at an address built from a long random ID, not the ward's name, so it can't be guessed."],
  ['Kept out of search engines', 'Every program page and response tells search engines not to index it.'],
  ['No ads or tracking cookies', 'Visits to a program are counted without cookies and without identifying anyone. We keep weekly totals for each ward.'],
  ['Encrypted in transit', 'All traffic uses HTTPS.'],
  ['Only invited editors', "Editing requires an account, and new editors join by invitation from your ward's account."],
  ['Not password-protected', 'Anyone who has the link or scans the QR code can read the program, like a paper program in the chapel. Leave out anything you would not print.']
];

export const NAV_LINKS = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/ward-bulletin-alternatives', label: 'Compare' },
  { href: '/articles', label: 'Guides' }
];

export const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/private-ward-program', label: 'Privacy and security' },
  { href: '/ward-bulletin-alternatives', label: 'Ward bulletin apps compared' },
  { href: '/articles', label: 'Guides' },
  { href: '/how-to-make-a-sacrament-meeting-program', label: 'How to make a sacrament meeting program' },
  { href: '/ward-program-templates', label: 'Sacrament meeting program templates' },
  { href: '/digital-ward-bulletin', label: 'How to make a digital ward bulletin' },
  { href: '/ward-bulletin-qr-code', label: 'Ward bulletin QR code' },
  { href: '/redesigned-ward-program', label: 'The redesigned program' },
  { href: '/edit-ward-program-on-phone', label: 'Editing on your phone' },
  { href: '/printable-sacrament-meeting-program', label: 'Printable sacrament meeting program' },
  { href: '/ward-program-tour', label: 'Tour of every screen' },
  { href: '/why-no-ward-search', label: 'Why there is no ward search' },
  { href: '/whats-new', label: "What's new" },
  { href: LINKS.programDemo, label: 'Program demo' },
  { href: LINKS.editorDemo, label: 'Editor demo' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' }
];
