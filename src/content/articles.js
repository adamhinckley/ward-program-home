import { pages } from '../pages/meta.js';

/**
 * Articles listed on /articles and in the home page's Articles section, newest first.
 * Add a new article here after giving it a page in meta.js and routes.js.
 * @typedef {{ page: import('../pages/meta.js').PageMeta, title: string, summary: string }} ArticleItem
 */

/** @type {ArticleItem[]} */
export const articles = [
  {
    page: pages.examplePrograms,
    title: 'If your favorite YouTube channel had a ward',
    summary: 'Made-up programs for Ward Radio, FAIR, Saints Unscripted, and 14 more Latter-day Saint channels. Open one to see what members see.'
  },
  {
    page: pages.programRedesign,
    title: 'The redesigned ward program',
    summary: 'Bottom tabs, an agenda split into cards, the new Program Header, Gap, Leaders, Speaker, and Prayer blocks, and a title on the image.'
  },
  {
    page: pages.guide,
    title: 'How to make a sacrament meeting program',
    summary: 'The usual order of the meeting, what to include in the program, and how to share it with your ward.'
  }
];
