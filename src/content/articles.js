import { pages } from '../pages/meta.js';

/**
 * Articles listed on /articles and in the home page's Articles section, newest first.
 * Add a new article here after giving it a page in meta.js and routes.js.
 * @typedef {{ page: import('../pages/meta.js').PageMeta, title: string, summary: string }} ArticleItem
 */

/** @type {ArticleItem[]} */
export const articles = [
  {
    page: pages.noWardSearch,
    title: "Why you can't search for a ward on Ward Program",
    summary: 'Why there will never be a public ward search, and why to ask before you put anyone\'s phone number on the program.'
  },
  {
    page: pages.printable,
    title: 'How to print your sacrament meeting program',
    summary: 'A two-minute video, then each step with a picture: make it fit on one folded sheet, print it, and fold it. Plus a free blank Word template.'
  },
  {
    page: pages.qrCode,
    title: 'A ward bulletin QR code you print once',
    summary: 'What to check before you print, where to put the sign, how big to make it, and how to test it.'
  },
  {
    page: pages.tour,
    title: 'A tour of Ward Program',
    summary: 'Every screen, with a screenshot: building the program, sharing it, announcements, contacts, Ward Admin, and what members see.'
  },
  {
    page: pages.programTemplates,
    title: 'Sacrament meeting program templates',
    summary: 'Six templates built into the editor: what each looks like, how to switch without retyping, and how to add lines and photos.'
  },
  {
    page: pages.phoneEditor,
    title: 'Edit your ward program on your phone',
    summary: 'Fill in names and hymns, move blocks, preview, and save, all from your phone.'
  },
  {
    page: pages.wardBulletin,
    title: 'How to make a digital ward bulletin',
    summary: 'Bulletin or program, what to put in it, how to move it to phones with a QR code, and how to keep it private.'
  },
  {
    page: pages.programRedesign,
    title: 'The redesigned ward program',
    summary: 'What members see: tabs along the bottom, the agenda in cards, and your ward name on the photo.'
  },
  {
    page: pages.guide,
    title: 'How to make a sacrament meeting program',
    summary: 'The usual order of the meeting, what to include in the program, and how to share it with your ward.'
  }
];
