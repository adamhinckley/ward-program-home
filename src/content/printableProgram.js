import { link, text } from './faq.js';
import { LINKS, PRICE } from './site.js';

/** The free Word file: the same folded sheet, blank. */
export const WORD_FILE = '/downloads/sacrament-meeting-program-template.docx';
/** Its name once saved. vercel.json and vite.config.js send the same one. */
export const WORD_FILE_NAME = 'sacrament-meeting-program-template.docx';

const IMAGE_DIR = '/images/printable-program';

/**
 * The paper program on the home page, captured from the app's print window with the sample ward
 * (Elegant template). The same program is on the phone in /images/program-templates/elegant.webp.
 */
export const paper = {
  front: {
    src: `${IMAGE_DIR}/front.webp`,
    width: 1000,
    height: 1545,
    alt: 'The front of a folded sacrament meeting program: a picture of the Savior, then Beehive Ward, a gold flourish, and December 20, 2026.'
  },
  inside: {
    src: `${IMAGE_DIR}/inside.webp`,
    width: 1800,
    height: 1391,
    alt: 'The program opened. On the left, Sacrament Meeting: the leaders, hymns, prayers, and speakers, each joined to a name by a dotted line, with gold flourishes between the parts. On the right, Announcements, grouped under Ward activities, Relief Society, Youth, Primary, and Building cleaning.'
  }
};

/** The program in the video and the steps below it, as printed. */
export const samplePaper = {
  front: {
    src: `${IMAGE_DIR}/sample-front.webp`,
    width: 1000,
    height: 1545,
    alt: "The front of a folded sacrament meeting program: a picture of the Savior, then Maple Grove Ward, a gold flourish, and January 3."
  },
  inside: {
    src: `${IMAGE_DIR}/sample-inside.webp`,
    width: 1800,
    height: 1391,
    alt: "The program opened. On the left, Sacrament Meeting: the leaders, hymns, prayers, and speakers, each joined to a name by a dotted line, with gold flourishes between the parts. On the right, Announcements, grouped under Ward Temple Night, Youth, Relief Society, Stake Conference, Primary, Missionaries, and Elders Quorum."
  }
};

/** Screens for each step, from the recordings behind the video. */
export const stepShots = {
  print: {
    src: `${IMAGE_DIR}/step-print.webp`,
    width: 1800,
    height: 970,
    alt: "The top of the Bulletin editor, with Print, Share, and Save buttons, and the program in a phone preview below.",
    caption: "Print is beside Share and Save.",
    closeUp: { src: `${IMAGE_DIR}/step-print-close.webp`, width: 816, height: 797 }
  },
  look: {
    src: `${IMAGE_DIR}/step-look.webp`,
    width: 1800,
    height: 1290,
    alt: "The Print program window with Folded and Open chosen. The preview shows the agenda on the left page and announcements with two pictures on the right. The list says 7 don't fit and won't print.",
    caption: "Folded, then Open. This one has too much for the page, and the window says so.",
    closeUp: { src: `${IMAGE_DIR}/step-look-close.webp`, width: 900, height: 763 }
  },
  pictures: {
    src: `${IMAGE_DIR}/step-pictures.webp`,
    width: 1800,
    height: 1290,
    alt: "The Announcements list with Pictures unchecked and marked \"Left off the paper\". The preview now shows only words, and 3 announcements still don't fit.",
    caption: "Without pictures, most of it fits.",
    closeUp: { src: `${IMAGE_DIR}/step-pictures-close.webp`, width: 781, height: 1620 }
  },
  uncheck: {
    src: `${IMAGE_DIR}/step-uncheck.webp`,
    width: 1800,
    height: 1290,
    alt: "The Announcements list with Ward Calendar and Building Cleaning unchecked. It says everything fits, with 9.5 pt text.",
    caption: "Two long announcements left off, and everything fits.",
    closeUp: { src: `${IMAGE_DIR}/step-uncheck-close.webp`, width: 781, height: 1620 }
  },
  edit: {
    src: `${IMAGE_DIR}/step-edit.webp`,
    width: 1800,
    height: 1290,
    alt: "An announcement being edited for paper. The box reads \"See youth hike photos and more announcements with the QR code on the back.\" Under it: \"Only the paper changes, not the program on phones.\"",
    caption: "Only the paper changes.",
    closeUp: { src: `${IMAGE_DIR}/step-edit-close.webp`, width: 781, height: 1620 }
  },
  qr: {
    src: `${IMAGE_DIR}/step-qr.webp`,
    width: 1800,
    height: 1290,
    alt: "The outside of the sheet: contacts and the QR code on the back, and the picture, ward name, and date on the front. The QR code choice reads Off, Front, Back, with Back chosen.",
    caption: "The QR code on the back, under the contacts.",
    closeUp: { src: `${IMAGE_DIR}/step-qr-close.webp`, width: 900, height: 1390 }
  },
  long: {
    src: `${IMAGE_DIR}/step-long.webp`,
    width: 1800,
    height: 1290,
    alt: "A Christmas program with Right page set to More agenda. The agenda fills the left page and continues on the right. Everything fits, with 12.5 pt text.",
    caption: "A Christmas program across both inside pages.",
    closeUp: { src: `${IMAGE_DIR}/step-long-close.webp`, width: 781, height: 1028 }
  },
  flip: {
    src: `${IMAGE_DIR}/step-flip.webp`,
    width: 1800,
    height: 904,
    alt: "Two printed sheets. Flip on long edge: the inside is upside down. Flip on short edge: the inside is right side up.",
    caption: "Choose short edge, or the inside comes out upside down."
  },
  pdf: {
    src: `${IMAGE_DIR}/step-pdf.webp`,
    width: 1800,
    height: 97,
    alt: "The bottom of the Print program window: Close, Download PDF, and Print.",
    caption: "Download PDF is beside Print.",
    closeUp: { src: `${IMAGE_DIR}/step-pdf-close.webp`, width: 813, height: 146 }
  },
  phoneMore: {
    src: `${IMAGE_DIR}/phone-more.webp`,
    width: 720,
    height: 464,
    alt: "The More menu in the phone editor, with Share the program and Print the program.",
    caption: "Tap More, then Print the program."
  },
  phonePrint: {
    src: `${IMAGE_DIR}/phone-print.webp`,
    width: 720,
    height: 1560,
    alt: "The print window on a phone, with tabs for What prints and Preview, the list of announcements, the QR code choice, and Download PDF and Print buttons.",
    caption: "What prints and Preview are tabs."
  }
};

export const wordTemplate = {
  src: `${IMAGE_DIR}/word-template.webp`,
  width: 1210,
  height: 1894,
  alt: 'The blank Word template, both sides. Outside: contacts on the left, and a box for a picture, the ward name, and the date on the right. Inside: the sacrament meeting agenda with dotted lines to each name, and announcements under headings.',
  caption: 'The Word template: outside, then inside.'
};

/** @type {import('./faq.js').FaqItem[]} */
export const printableFaq = [
  {
    question: 'Does printing cost extra?',
    answer: [
      [
        text(`No. Printing and the PDF come with every ward's ${PRICE.trialDays}-day free trial and with the subscription, ${PRICE.display} a ${PRICE.period} for the whole ward. You can also `),
        link(LINKS.editorDemo, 'print the sample program in the demo'),
        text(', with no account. '),
        link('/pricing', 'See pricing'),
        text('.')
      ]
    ]
  },
  {
    question: 'What if a speaker changes after we print?',
    answer: [[text('Change the name and press Save. The paper copies stay as they are, but anyone who scans the QR code sees the new name.')]]
  },
  {
    question: 'Is there a blank sacrament meeting program in Word?',
    answer: [[text('Yes. '), link(WORD_FILE, 'Download the free Word template'), text(' on this page. It has the same folded layout, and you type everything in yourself. No sign-up.')]]
  }
];
