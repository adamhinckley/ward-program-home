import { pages } from '../pages/meta.js';

/**
 * Articles listed on /articles and in the home page's Articles section, newest first.
 * Add a new article here after giving it a page in meta.js and routes.js.
 * @typedef {{ page: import('../pages/meta.js').PageMeta, title: string, summary: string }} ArticleItem
 */

/** @type {ArticleItem[]} */
export const articles = [
  {
    page: pages.tour,
    title: 'A tour of Ward Program',
    summary: 'Every screen, with a screenshot: building the program, sharing it, announcements, contacts, Ward Admin, and what members see.'
  },
  {
    page: pages.programTemplates,
    title: 'Ward program templates',
    summary: 'Ways to arrange your program, with screenshots: templates, lines between the parts, and photos.'
  },
  {
    page: pages.phoneEditor,
    title: 'Edit your ward program on your phone',
    summary: 'The editor\'s new phone layout: fill in names and hymns, move blocks, preview, and save.'
  },
  {
    page: pages.wardBulletin,
    title: 'How to make a digital ward bulletin',
    summary: 'Bulletin or program, what to put in it, how to move it to phones with a QR code, and how to keep it private.'
  },
  {
    page: pages.programRedesign,
    title: 'The redesigned ward program',
    summary: 'Bottom tabs, an agenda split into cards, the new Program Header, Divider, Leaders, Speaker, and Prayer blocks, and a title on the image.'
  },
  {
    page: pages.guide,
    title: 'How to make a sacrament meeting program',
    summary: 'The usual order of the meeting, what to include in the program, and how to share it with your ward.'
  }
];
