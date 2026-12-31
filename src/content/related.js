import { indexablePages, pages } from '../pages/meta.js';

/**
 * "Keep reading" links at the bottom of each page: [path, link text]. The text describes the page
 * it opens, so readers and search engines both know what's behind it.
 * @type {Record<string, [string, string][]>}
 */
const RELATED = {
  [pages.pricing.path]: [
    [pages.alternatives.path, 'Ward bulletin apps compared, including the free ones'],
    [pages.tour.path, 'Tour every screen of Ward Program'],
    [pages.privacy.path, "Who can see your ward's program"]
  ],
  [pages.privacy.path]: [
    [pages.noWardSearch.path, "Why you can't search for a ward on Ward Program"],
    [pages.alternatives.path, 'Which bulletin apps have a public ward search'],
    [pages.pricing.path, 'What Ward Program costs']
  ],
  [pages.noWardSearch.path]: [
    [pages.privacy.path, "Who can see your ward's program"],
    [pages.alternatives.path, 'Which bulletin apps have a public ward search'],
    [pages.qrCode.path, 'How the ward bulletin QR code works']
  ],
  [pages.alternatives.path]: [
    [pages.wardBulletin.path, 'How to make a digital ward bulletin'],
    [pages.qrCode.path, 'A ward bulletin QR code you print once'],
    [pages.pricing.path, 'Ward Program pricing and free trial']
  ],
  [pages.guide.path]: [
    [pages.programTemplates.path, 'Six sacrament meeting program templates'],
    [pages.wardBulletin.path, 'How to make a digital ward bulletin'],
    [pages.printable.path, 'How to print your sacrament meeting program, and a free Word template']
  ],
  [pages.printable.path]: [
    [pages.guide.path, 'How to make a sacrament meeting program, step by step'],
    [pages.programTemplates.path, 'Six sacrament meeting program templates'],
    [pages.wardBulletin.path, 'How to make a digital ward bulletin']
  ],
  [pages.wardBulletin.path]: [
    [pages.qrCode.path, 'A ward bulletin QR code you print once'],
    [pages.alternatives.path, 'Ward bulletin apps compared'],
    [pages.guide.path, 'The usual order of sacrament meeting']
  ],
  [pages.qrCode.path]: [
    [pages.wardBulletin.path, 'How to make a digital ward bulletin'],
    [pages.privacy.path, "Who can see your ward's program"],
    [pages.alternatives.path, 'Ward bulletin apps compared']
  ],
  [pages.programRedesign.path]: [
    [pages.programTemplates.path, 'Six sacrament meeting program templates'],
    [pages.tour.path, 'Tour every screen of Ward Program'],
    [pages.whatsNew.path, "What's new in Ward Program"]
  ],
  [pages.phoneEditor.path]: [
    [pages.tour.path, 'Tour every screen of Ward Program'],
    [pages.programTemplates.path, 'Six sacrament meeting program templates'],
    [pages.whatsNew.path, "What's new in Ward Program"]
  ],
  [pages.programTemplates.path]: [
    [pages.printable.path, 'How to print your sacrament meeting program, and a free Word template'],
    [pages.phoneEditor.path, 'Edit your ward program on your phone'],
    [pages.programRedesign.path, 'What members see in the program']
  ],
  [pages.tour.path]: [
    [pages.qrCode.path, 'Set up the QR code for your chapel'],
    [pages.programTemplates.path, 'Six sacrament meeting program templates'],
    [pages.pricing.path, 'Ward Program pricing and free trial']
  ],
  [pages.whatsNew.path]: [
    [pages.tour.path, 'Tour every screen of Ward Program'],
    [pages.programRedesign.path, 'What members see in the program'],
    [pages.phoneEditor.path, 'Edit your ward program on your phone']
  ]
};

const known = new Set(indexablePages.map((page) => page.path));
for (const [path, links] of Object.entries(RELATED)) {
  for (const [href] of links) {
    if (!known.has(href) || href === path) throw new Error(`related.js: ${path} links to ${href}`);
  }
}

/** @param {string} path */
export const relatedLinks = (path) => {
  const links = RELATED[path];
  if (!links) throw new Error(`related.js: no links for ${path}`);
  return links;
};
