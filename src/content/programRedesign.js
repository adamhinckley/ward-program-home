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
    alt: 'Phone screen of the redesigned program: a photo with "Beehive Ward" and "December 6, 2026" written over its bottom edge, a card with the presiding, conducting, chorister and accompanist names in two columns, a card with the opening hymn and opening prayer, a card with the sacrament hymn, and a tab bar with Agenda, Announcements (showing 4), Contacts and Settings.',
    caption: 'The agenda, with the ward name and date on the image. The first card is a Leaders block on its own.'
  },
  announcements: {
    src: `${IMAGE_DIR}/announcements.webp`,
    width: 780,
    height: 1688,
    alt: 'The Announcements tab: "4 topics this week" with an Expand all button, the Ward Announcements topic opened to show two items, and Relief Society, Elders Quorum and Youth topics closed, each showing a short preview.',
    caption: 'Announcements, one card per topic. Tap a topic to open it.'
  },
  contacts: {
    src: `${IMAGE_DIR}/contacts.webp`,
    width: 780,
    height: 1688,
    alt: 'The Contacts tab: a search box, then five ward leaders, each with a calling, name and phone number and round buttons to text or call.',
    caption: 'Contacts, with a button to text and a button to call.'
  },
  settingsDark: {
    src: `${IMAGE_DIR}/settings-dark.webp`,
    width: 780,
    height: 1688,
    alt: 'The program in dark mode with the Appearance and sharing panel open: Light, Dark and Auto choices with Dark selected, a QR code (blurred in this picture), Share and Copy link buttons, and an Add to Home Screen button.',
    caption: 'Settings, shown in dark mode. The QR code is blurred in this picture.'
  },
  gapComparison: {
    src: `${IMAGE_DIR}/gap-comparison.webp`,
    width: 1300,
    height: 1107,
    alt: 'The same program twice, side by side. On the left, with no Gap, the leaders, opening hymn, opening prayer, the Ward Business heading, the sacrament hymn, speakers, a musical number and the closing hymn all run down one long card. On the right, with a Gap above Ward Business, the first card ends after the opening prayer and a second card starts with Ward Business.',
    caption: 'No Gap (left), and a Gap above Ward Business (right).'
  },
  editorBlocks: {
    src: `${IMAGE_DIR}/editor-blocks.webp`,
    width: 1400,
    height: 1021,
    alt: 'The Bulletin page in the editor: the Program blocks panel lists Image, Date, Center Text, Gap ("Start a new card in the program"), Leaders, Speaker, Prayer, Music and Split Text. Beside it, the phone canvas shows an Image block, a Leaders block with four names, and a Gap block.',
    caption: 'The Program blocks panel. Drag a block into the phone canvas.'
  },
  imageSettings: {
    src: `${IMAGE_DIR}/editor-image-settings.webp`,
    width: 784,
    height: 1012,
    alt: 'The Image block open in the editor: the image, its Image URL, "Show text on the image" switched on, "Beehive Ward" typed in the Text on the image box, and "Show the date on the image" switched on.',
    caption: 'The Image block, opened with its pencil button.'
  },
  agendaNameBelowImage: {
    src: `${IMAGE_DIR}/agenda-name-below-image.webp`,
    width: 780,
    height: 1688,
    alt: 'Phone screen of the redesigned program with the photo at the top and "Beehive Ward" and "December 6, 2026" centered below it, then one card holding a two-column grid of leaders, the opening hymn, the opening prayer, a Ward Business heading, the sacrament hymn, a speaker and a musical number.',
    caption: 'The ward name and date below the image. This program has no Gaps, so the agenda is one card.'
  },
  previewMode: {
    src: `${IMAGE_DIR}/editor-preview-mode.webp`,
    width: 1400,
    height: 1177,
    alt: 'The Bulletin page with Preview mode switched on: the Program blocks are dimmed, and the phone shows the redesigned program with Beehive Ward and the date on the image, the leaders card, the opening hymn and prayer card, and the tab bar.',
    caption: 'Preview mode shows your changes the way members will see them.'
  }
};

/** @type {import('./faq.js').FaqItem[]} */
export const programRedesignFaq = [
  {
    question: 'How do I know if my ward has the redesigned program?',
    answer: [[text('Open the Bulletin page in the editor. If the Program blocks panel lists Gap where it used to say Divider, your ward has it. It is rolling out to wards gradually. To ask about it for your ward, send a note from the Contact Us page in the editor.')]]
  },
  {
    question: 'Do I need to rebuild our program?',
    answer: [[text('No. The redesign shows the program you already have: the same blocks, announcements and contacts. You may want to add or move Gaps so the cards break where you like.')]]
  },
  {
    question: 'Do members need to do anything?',
    answer: [[text('No. They open it with the same QR code and link as before, with no app and no login. If they added it to their home screen, it opens from there the same way.')]]
  }
];
