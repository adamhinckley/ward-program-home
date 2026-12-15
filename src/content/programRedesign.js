import { text } from './faq.js';

/** Screenshots for /redesigned-ward-program, in public/images/program-redesign/. */
const IMAGE_DIR = '/images/program-redesign';

/** @typedef {{ src: string, width: number, height: number, alt: string, caption: string }} Shot */

/** @type {Record<string, Shot>} */
export const shots = {
  agendaTextOnImage: {
    src: `${IMAGE_DIR}/agenda-text-on-image.webp`,
    width: 780,
    height: 1688,
    alt: 'Phone screen of the redesigned program: a photo with "Beehive Ward" and "December 6, 2026" over its bottom edge, a two-column card for presiding, conducting, chorister, and accompanist, a card with the opening hymn and prayer, a card with the sacrament hymn, and a bottom tab bar with Agenda, Announcements (showing 4), Contacts, and Settings.',
    caption: 'Ward name and date on the image, with a Leaders block on its own card.'
  },
  agendaPrimaryProgram: {
    src: `${IMAGE_DIR}/agenda-primary-program.webp`,
    width: 780,
    height: 1688,
    alt: 'Phone screen of the redesigned program: a painting of Jesus Christ with children, with "Primary Program" and "December 6, 2026" over its bottom edge, then the leaders card, the opening hymn and prayer card, and the sacrament hymn card.',
    caption: '"Primary Program" on the image for a special Sunday. Painting: Christ and Children from around the World, by Del Parson.'
  },
  announcementsSections: {
    src: `${IMAGE_DIR}/announcements-sections.webp`,
    width: 780,
    height: 1688,
    alt: 'Announcements as sections, with a count of 5 on the tab. The open Baptism card shows a photo of two sister missionaries and an invitation to the baptism of Emma Lopez on Saturday, December 12. Closed cards for Ward Announcements, Missionary Lessons, and Relief Society sit below.',
    caption: 'Sections. Photo from the Church media library.'
  },
  announcementsPage: {
    src: `${IMAGE_DIR}/announcements-page.webp`,
    width: 780,
    height: 1688,
    alt: 'Announcements as a single page, with no count on the tab: the Baptism heading, photo, and invitation, then the Ward Announcements list, then the Missionary Lessons heading.',
    caption: 'Single page.'
  },
  contacts: {
    src: `${IMAGE_DIR}/contacts.webp`,
    width: 780,
    height: 1688,
    alt: 'The Contacts tab: a search box above five ward leaders, each with a calling, name, phone number, and round buttons to text or call.',
    caption: 'Contacts, with buttons to text or call each leader.'
  },
  settingsDark: {
    src: `${IMAGE_DIR}/settings-dark.webp`,
    width: 780,
    height: 1688,
    alt: 'The program in dark mode with the Appearance and sharing panel open: Light, Dark, and Auto choices with Dark selected, a QR code (blurred in this picture), Share and Copy link buttons, and an Add to Home Screen button.',
    caption: 'Settings in dark mode (QR code blurred).'
  },
  gapComparison: {
    src: `${IMAGE_DIR}/gap-comparison.webp`,
    width: 1300,
    height: 1107,
    alt: 'The same program twice, side by side. On the left, with no Divider, the leaders, opening hymn, opening prayer, the Ward Business heading, the sacrament hymn, speakers, a musical number, and the closing hymn all run down one long card. On the right, with a Divider above Ward Business, the first card ends after the opening prayer and a second card starts with Ward Business.',
    caption: 'No Divider (left) and a Divider above Ward Business (right).'
  },
  editorBlocks: {
    src: `${IMAGE_DIR}/editor-blocks.webp`,
    width: 1400,
    height: 1021,
    alt: 'The Bulletin page in the editor: the Program blocks panel lists Image, Program Header ("Ward name and meeting date"), Center Text ("Section headings and centered text"), Gap ("Start a new card in the program"), Leaders, Speaker, Prayer, Music, and Split Text. Beside it, the phone canvas shows the Image block with its overlay switches and a Leaders block below.',
    caption: 'Drag blocks from Program blocks onto the phone canvas.'
  },
  imageSettings: {
    src: `${IMAGE_DIR}/editor-image-settings.webp`,
    width: 784,
    height: 1012,
    alt: 'The Image block open in the editor: the image, its Image URL, "Show text on the image" switched on, "Beehive Ward" typed in the Text on the image box, and "Show the date on the image" switched on.',
    caption: 'The Image block, opened with its pencil button.'
  },
  programHeaderSettings: {
    src: `${IMAGE_DIR}/editor-program-header.webp`,
    width: 784,
    height: 522,
    alt: 'The Program Header block open in the editor: "Beehive Ward" and "December 6, 2026" previewed above a Ward Name input containing "Beehive Ward" and a "Show date" switch turned on.',
    caption: 'The Program Header block keeps your ward name and Sunday date together.'
  },
  agendaNameBelowImage: {
    src: `${IMAGE_DIR}/agenda-name-below-image.webp`,
    width: 780,
    height: 1688,
    alt: 'Phone screen of the redesigned program with the photo at the top and "Beehive Ward" and "December 6, 2026" centered below it, then one card holding a two-column grid of leaders, the opening hymn, the opening prayer, a Ward Business heading, the sacrament hymn, a speaker, and a musical number.',
    caption: 'Ward name and date below the image, with no Dividers (one card).'
  },
  previewMode: {
    src: `${IMAGE_DIR}/editor-preview-mode.webp`,
    width: 1400,
    height: 1176,
    alt: 'The Bulletin page with Preview mode switched on: the Program blocks panel (including Program Header and Gap) is dimmed, and the phone shows the redesigned program with Beehive Ward and the date on the image, the leaders card, the opening hymn and prayer card, and the sacrament hymn card.',
    caption: 'Preview mode shows the program as members see it.'
  }
};

/** @type {import('./faq.js').FaqItem[]} */
export const programRedesignFaq = [
  {
    question: 'Do I need to rebuild our program?',
    answer: [[text('No. Your existing blocks, announcements, and contacts stay in place. You may just want to add or move Dividers so the cards break where you like.')]]
  },
  {
    question: 'Do members need a new QR code or link?',
    answer: [[text('No. The QR code in your chapel, your ward link, and any home screen shortcuts members already saved all keep working, with nothing to download and no login.')]]
  }
];
