/** Screenshots for /ward-program-templates, in public/images/program-templates/. */
const IMAGE_DIR = '/images/program-templates';

/** @typedef {{ src: string, width: number, height: number, alt: string, caption: string }} Shot */

/** @type {Record<string, Shot>} */
export const shots = {
  simple: {
    src: `${IMAGE_DIR}/simple.webp`,
    width: 780,
    height: 2188,
    alt: 'A program on a phone with a picture of the Savior at the top, then Beehive Ward and the date, then one white card holding the whole meeting: the leaders, hymns, prayers, Ward Business, speakers, and the closing hymn and prayer.',
    caption: 'Simple: the whole meeting in one card.'
  },
  sections: {
    src: `${IMAGE_DIR}/sections.webp`,
    width: 780,
    height: 2372,
    alt: 'The same program split into four white cards: the leaders, the opening hymn and prayer, Ward Business through the last speaker, and the closing hymn and prayer.',
    caption: 'Sections: a card for each part of the meeting.'
  },
  fineLines: {
    src: `${IMAGE_DIR}/fine-lines.webp`,
    width: 780,
    height: 2508,
    alt: 'The program in one card, with a soft gray line, fading at both ends, after the leaders, after the opening prayer, after the sacrament hymn, and before the closing hymn.',
    caption: 'Fine lines: one card, with a soft line between the parts.'
  },
  classic: {
    src: `${IMAGE_DIR}/classic.webp`,
    width: 780,
    height: 2404,
    alt: 'The leaders in their own card, then the meeting in a second card, with a gold diamond between two thin lines before Ward Business and again before the closing hymn.',
    caption: 'Classic: leaders on their own card, then gold jewels.'
  },
  elegant: {
    src: `${IMAGE_DIR}/elegant.webp`,
    width: 780,
    height: 2488,
    alt: 'The program in one card, with a gold flourish of curls and a small star after the leaders, before Ward Business, and before the closing hymn.',
    caption: 'Elegant: one card with a gold flourish between the parts.'
  },
  coverPhoto: {
    src: `${IMAGE_DIR}/cover-photo.webp`,
    width: 780,
    height: 2510,
    alt: 'Beehive Ward and the date written in white over the bottom of the picture of the Savior, then the leaders in a card, then the meeting in a second card with small gold stars between the parts.',
    caption: 'Cover photo: the ward name and date on the photo.'
  },
  newWard: {
    src: `${IMAGE_DIR}/new-ward.webp`,
    width: 1600,
    height: 1075,
    alt: 'The editor on a computer. Above Preview mode, a cream box says "Start from a template. Pick how your program looks. You can change it any time." with a Choose a template button. Below Preview mode is a Templates button, then the Program blocks. The program is on the right.',
    caption: 'A new ward sees Start from a template.'
  },
  templatesDialog: {
    src: `${IMAGE_DIR}/templates-dialog.webp`,
    width: 1536,
    height: 1688,
    alt: 'The Templates window: "Choose how your program is arranged. Your names, hymns and headings stay." Six small sketches of the program, named Simple, Sections (marked Current), Fine lines, Classic, Elegant, and Cover photo, each with a short description. Elegant is picked, and the button says Use Elegant.',
    caption: 'Templates shows each layout with your own program.'
  },
  linePicker: {
    src: `${IMAGE_DIR}/line-picker.webp`,
    width: 756,
    height: 808,
    alt: 'A Divider block open in the editor with seven choices: Empty gap (space between sections), Soft line, Dots, Diamond, Star, Jewel, and Flourish, which is picked. Below: "An empty gap starts a new card. A line keeps the card going and draws the line here."',
    caption: 'Pick a line for a Divider, or leave an empty gap.'
  },
  elegantDark: {
    src: `${IMAGE_DIR}/elegant-dark.webp`,
    width: 780,
    height: 2488,
    alt: 'The Elegant program in dark mode: light text on a dark navy card, and the gold flourishes still easy to see.',
    caption: 'Elegant in dark mode.'
  },
  coverPhotoDark: {
    src: `${IMAGE_DIR}/cover-photo-dark.webp`,
    width: 780,
    height: 2510,
    alt: 'The Cover photo program in dark mode: the ward name and date on the photo, dark navy cards, and gold stars between the parts.',
    caption: 'Cover photo in dark mode.'
  },
  sacramentPhoto: {
    src: `${IMAGE_DIR}/sacrament-photo.webp`,
    width: 780,
    height: 2752,
    alt: 'The Sections program with a second picture, a painting of the Last Supper, in the Ward Business card just before the sacrament hymn.',
    caption: 'A second photo before the sacrament hymn.'
  },
  noPhoto: {
    src: `${IMAGE_DIR}/no-photo.webp`,
    width: 780,
    height: 2118,
    alt: 'The Fine lines program with no photo: Beehive Ward and the date at the top, then one card with soft lines between the parts.',
    caption: 'No photo at all.'
  }
};
