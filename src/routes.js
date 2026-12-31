import Pricing from './pages/Pricing.svelte';
import Privacy from './pages/Privacy.svelte';
import Alternatives from './pages/Alternatives.svelte';
import Articles from './pages/Articles.svelte';
import Guide from './pages/Guide.svelte';
import WardBulletin from './pages/WardBulletin.svelte';
import QrCode from './pages/QrCode.svelte';
import PrintableProgram from './pages/PrintableProgram.svelte';
import WhatsNew from './pages/WhatsNew.svelte';
import NoWardSearch from './pages/NoWardSearch.svelte';
import ProgramRedesign from './pages/ProgramRedesign.svelte';
import PhoneEditor from './pages/PhoneEditor.svelte';
import ProgramTemplates from './pages/ProgramTemplates.svelte';
import Tour from './pages/Tour.svelte';
import Showcase from './pages/Showcase.svelte';
import HomeProposed from './pages/HomeProposed.svelte';
import HomeVideo from './pages/HomeVideo.svelte';
import PrivacyPolicy from './pages/PrivacyPolicy.svelte';
import Terms from './pages/Terms.svelte';
import NotFound from './pages/NotFound.svelte';
import { pages } from './pages/meta.js';

/** @typedef {{ meta: import('./pages/meta.js').PageMeta, component: import('svelte').Component<any>, file: string }} Route */

/** Every page the build writes. `file` is its path inside dist/ (Vercel serves `pricing.html` at `/pricing`). */
/** @type {Route[]} */
export const routes = [
  { meta: pages.home, component: HomeVideo, file: 'index.html' },
  { meta: pages.pricing, component: Pricing, file: 'pricing.html' },
  { meta: pages.privacy, component: Privacy, file: 'private-ward-program.html' },
  { meta: pages.alternatives, component: Alternatives, file: 'ward-bulletin-alternatives.html' },
  { meta: pages.articles, component: Articles, file: 'articles.html' },
  { meta: pages.guide, component: Guide, file: 'how-to-make-a-sacrament-meeting-program.html' },
  { meta: pages.wardBulletin, component: WardBulletin, file: 'digital-ward-bulletin.html' },
  { meta: pages.qrCode, component: QrCode, file: 'ward-bulletin-qr-code.html' },
  { meta: pages.printable, component: PrintableProgram, file: 'printable-sacrament-meeting-program.html' },
  { meta: pages.programRedesign, component: ProgramRedesign, file: 'redesigned-ward-program.html' },
  { meta: pages.phoneEditor, component: PhoneEditor, file: 'edit-ward-program-on-phone.html' },
  { meta: pages.programTemplates, component: ProgramTemplates, file: 'ward-program-templates.html' },
  { meta: pages.tour, component: Tour, file: 'ward-program-tour.html' },
  { meta: pages.noWardSearch, component: NoWardSearch, file: 'why-no-ward-search.html' },
  { meta: pages.whatsNew, component: WhatsNew, file: 'whats-new.html' },
  { meta: pages.privacyPolicy, component: PrivacyPolicy, file: 'privacy-policy.html' },
  { meta: pages.terms, component: Terms, file: 'terms.html' },
  // Prototypes: only in `npm run dev`, never built or deployed.
  ...(import.meta.env.DEV
    ? [
        { meta: pages.homeProposed, component: HomeProposed, file: 'prototype-home.html' },
        { meta: pages.homeVideo, component: HomeVideo, file: 'prototype-home-video.html' },
        { meta: pages.showcase, component: Showcase, file: 'prototype-showcase.html' }
      ]
    : []),
  { meta: pages.notFound, component: NotFound, file: '404.html' }
];

const notFound = /** @type {Route} */ (routes.find((r) => r.meta === pages.notFound));

/** @param {string} path */
export function routeFor(path) {
  const normalized = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return routes.find((r) => r.meta.path === normalized && r !== notFound) ?? notFound;
}
