import { link, text } from './faq.js';
import { PRICE } from './site.js';

/** Screenshots for /ward-program-templates, in public/images/program-templates/. */
const IMAGE_DIR = '/images/program-templates';

/** The program's tab bar, pinned at the bottom of each phone frame (cut from the shots). */
const TAB_BAR = {
  light: `${IMAGE_DIR}/tab-bar-light.webp`,
  dark: `${IMAGE_DIR}/tab-bar-dark.webp`
};

/** @typedef {{ src: string, width: number, height: number, alt: string, caption?: string, label?: string, tabBar?: string, theme?: 'light' | 'dark', start?: number }} Shot */

/** @type {Record<string, Shot>} */
export const shots = {
  simple: {
    src: `${IMAGE_DIR}/simple.webp`,
    width: 780,
    height: 2168,
    alt: 'A program on a phone with a picture of the Savior at the top, then Beehive Ward and the date, then one white card holding the whole meeting: the leaders, hymns, prayers, Ward Business, speakers, and the closing hymn and prayer.',
    label: 'Simple',
    caption: 'The whole meeting in one card.',
    tabBar: TAB_BAR.light
  },
  sections: {
    src: `${IMAGE_DIR}/sections.webp`,
    width: 780,
    height: 2352,
    alt: 'The same program split into four white cards: the leaders, the opening hymn and prayer, Ward Business through the last speaker, and the closing hymn and prayer.',
    label: 'Sections',
    caption: 'A card for each part of the meeting.',
    tabBar: TAB_BAR.light
  },
  fineLines: {
    src: `${IMAGE_DIR}/fine-lines.webp`,
    width: 780,
    height: 2488,
    alt: 'The program in one card, with a soft gray line, fading at both ends, after the leaders, after the opening prayer, after the sacrament, and before the closing hymn.',
    label: 'Fine lines',
    caption: 'One card, with a soft line between the parts.',
    tabBar: TAB_BAR.light
  },
  classic: {
    src: `${IMAGE_DIR}/classic.webp`,
    width: 780,
    height: 2384,
    alt: 'The leaders in their own card, then the meeting in a second card, with a gold jewel (a diamond inside a diamond, between double lines) before Ward Business and again before the closing hymn.',
    label: 'Classic',
    caption: 'Leaders on their own card, then small gold jewels between the parts.',
    tabBar: TAB_BAR.light
  },
  elegant: {
    src: `${IMAGE_DIR}/elegant.webp`,
    width: 780,
    height: 2468,
    alt: 'The program in one card, with a gold flourish of curls and a small star after the leaders, before Ward Business, and before the closing hymn.',
    label: 'Elegant',
    caption: 'One card, with a gold flourish between the parts.',
    tabBar: TAB_BAR.light
  },
  coverPhoto: {
    src: `${IMAGE_DIR}/cover-photo.webp`,
    width: 780,
    height: 2490,
    alt: 'Beehive Ward and the date written in white over the bottom of the picture of the Savior, then the leaders in a card, then the meeting in a second card with small gold stars between the parts.',
    label: 'Cover photo',
    caption: 'The ward name and date on the photo, with gold stars.',
    tabBar: TAB_BAR.light
  },
  templatesDialog: {
    src: `${IMAGE_DIR}/templates-dialog.webp`,
    width: 1536,
    height: 1688,
    alt: 'The Templates window: "Choose how your program is arranged. Your names, hymns and headings stay." Six small sketches of the program, named Simple, Sections (marked Current), Fine lines, Classic, Elegant, and Cover photo, each with a short description. Elegant is picked, and the button says Use Elegant.',
    caption: 'Choosing a template in the editor.'
  },
  linePicker: {
    src: `${IMAGE_DIR}/line-picker.webp`,
    width: 756,
    height: 808,
    alt: 'A Divider block open in the editor with seven choices: Empty gap (space between sections), Soft line, Dots, Diamond, Star, Jewel, and Flourish, which is picked. Below: "An empty gap starts a new card. A line keeps the card going and draws the line here."',
    caption: 'Pick a line, or an empty gap.'
  },
  elegantDark: {
    src: `${IMAGE_DIR}/elegant-dark.webp`,
    width: 780,
    height: 2468,
    alt: 'The Elegant program in dark mode: light text on a dark navy card, and the gold flourishes still easy to see.',
    label: 'Elegant, dark mode',
    tabBar: TAB_BAR.dark,
    theme: 'dark'
  },
  sacramentPhoto: {
    src: `${IMAGE_DIR}/sacrament-photo.webp`,
    width: 780,
    height: 2732,
    alt: 'The Sections program with a second picture, a painting of the Last Supper, in the Ward Business card just before the sacrament hymn.',
    label: 'A second photo',
    caption: 'An Image block before the sacrament hymn.',
    start: 0.44,
    tabBar: TAB_BAR.light
  }
};

/** @type {import('./faq.js').FaqItem[]} */
export const templatesFaq = [
  {
    question: 'Are the sacrament meeting program templates free?',
    answer: [
      [
        text(`You can try all six in the editor demo for free, without an account. To save a program for your ward, start a ${PRICE.trialDays}-day free trial with no credit card. After that it's ${PRICE.display} a ${PRICE.period} for the whole ward, with every template included. `),
        link('/pricing', 'See pricing'),
        text('.')
      ]
    ]
  },
  {
    question: 'Can we change templates later?',
    answer: [[text('Yes, any week. Your names, hymns, and headings stay, and the QR code stays the same.')]]
  },
  {
    question: 'Do the templates work for fast Sunday or the Primary program?',
    answer: [[text('Yes. Add, rename, or delete blocks to match the meeting, such as bearing of testimonies, a baby blessing, or the songs and speaking parts in a Primary program.')]]
  },
  {
    question: 'Do the templates print?',
    answer: [
      [
        text('Yes. Your program prints on one folded sheet, and the lines and flourishes from your template print too. '),
        link('/printable-sacrament-meeting-program', 'See the printed program'),
        text(', or get the free blank one in Word.')
      ]
    ]
  }
];
