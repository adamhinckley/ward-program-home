import { link, text } from './faq.js';
import { PRICE } from './site.js';

/** Images for /digital-ward-bulletin, in public/images/ward-bulletin/. */
const IMAGE_DIR = '/images/ward-bulletin';

/** @type {Record<string, import('./programRedesign.js').Shot>} */
export const shots = {
  phone: {
    src: `${IMAGE_DIR}/digital-ward-bulletin-on-phone.webp`,
    width: 780,
    height: 1688,
    alt: 'A digital ward bulletin on a phone: "Beehive Ward" and the date over a photo, then the presiding and conducting leaders, chorister and accompanist, the opening hymn with its number, the opening prayer, and the sacrament hymn.',
    caption: 'A ward bulletin on a phone, made with Ward Program.'
  },
  qrSign: {
    src: `${IMAGE_DIR}/ward-bulletin-qr-code-sign.webp`,
    width: 1200,
    height: 900,
    alt: 'A sign for the chapel doors reading "Beehive Ward, This week\'s ward bulletin," with a QR code and "Point your phone\'s camera here. No app or login needed."',
    caption: 'A QR code sign for the chapel doors. Scan this one to open the demo bulletin.'
  }
};

/** @type {import('./faq.js').FaqItem[]} */
export const wardBulletinFaq = [
  {
    question: 'Is a ward bulletin the same as a sacrament meeting program?',
    answer: [[text('Yes. Some wards call it the bulletin and others call it the program. Both mean the page members read during sacrament meeting, with the hymns, prayers, speakers, and announcements.')]]
  },
  {
    question: 'Do members need to download an app to read a digital ward bulletin?',
    answer: [[text("Not with a web app. Members scan the QR code or tap the link, and it opens in their phone's browser with no download, account, or login.")]]
  },
  {
    question: 'Can we put our sacrament meeting program on phones instead of paper?',
    answer: [
      [
        text("That's up to your bishopric. "),
        link('https://www.churchofjesuschrist.org/study/manual/general-handbook/29-meetings-in-the-church?lang=eng', 'Chapter 29 of the General Handbook'),
        text(", which covers sacrament meeting, doesn't mention printed programs. It says most announcements can be printed, shared electronically, or shared in other meetings. Or do both: keep a few paper copies for visitors and members without a phone.")
      ]
    ]
  },
  {
    question: 'Do we need a new QR code every week?',
    answer: [[text("Not if the tool keeps the same link. With Ward Program, your ward's QR code stays the same and always opens the current bulletin, so you print it once.")]]
  },
  {
    question: 'How much does a digital ward bulletin cost?',
    answer: [
      [
        text(`Several tools are free, including Ward Agenda, WardBullet, and WardBulletin. Ward Program costs ${PRICE.display} a ${PRICE.period} per ward after a ${PRICE.trialDays}-day free trial, and members never pay. `),
        link('/ward-bulletin-alternatives', 'Compare them'),
        text('.')
      ]
    ]
  }
];
