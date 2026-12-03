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
    question: 'Do members need an app to read a digital ward bulletin?',
    answer: [[text("Not with a web-based bulletin. Members scan the QR code or tap the link, and it opens in their phone's browser. Ward Program needs no app, account, or login.")]]
  },
  {
    question: 'How much does a digital ward bulletin cost?',
    answer: [
      [
        text(`WardBullet and Ward Bulletin App are free, but both list wards in a public search. Ward Program costs ${PRICE.display} a ${PRICE.period} per ward after a ${PRICE.trialDays}-day free trial, and members never pay. `),
        link('/pricing', 'See pricing'),
        text('.')
      ]
    ]
  }
];
