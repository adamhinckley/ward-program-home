import { CREATOR, LINKS, OWNER, PRICE } from './site.js';

/** @typedef {{ type: 'text', value: string }} TextFragment */
/** @typedef {{ type: 'strong', value: string }} StrongFragment */
/** @typedef {{ type: 'link', href: string, label: string }} LinkFragment */
/** @typedef {TextFragment | StrongFragment | LinkFragment} FaqFragment */
/** @typedef {{ question: string, answer: FaqFragment[][], open?: boolean }} FaqItem */

/** @param {string} value @returns {TextFragment} */
export const text = (value) => ({ type: 'text', value });

/** @param {string} value @returns {StrongFragment} */
export const strong = (value) => ({ type: 'strong', value });

/** @param {string} href @param {string} label @returns {LinkFragment} */
export const link = (href, label) => ({ type: 'link', href, label });

/**
 * Markdown version of an answer for llms.txt, keeping links (relative ones made absolute).
 * @param {FaqFragment[][]} answer
 * @param {(href: string) => string} absolute
 */
export function answerToMarkdown(answer, absolute) {
  return answer
    .map((paragraph) =>
      paragraph
        .map((fragment) =>
          fragment.type === 'link' ? `[${fragment.label}](${absolute(fragment.href)})` : fragment.value
        )
        .join('')
    )
    .join('\n\n');
}

/**
 * Plain-text version of an answer, for JSON-LD.
 * @param {FaqFragment[][]} answer
 */
export function answerToText(answer) {
  return answer
    .map((paragraph) =>
      paragraph.map((fragment) => (fragment.type === 'link' ? fragment.label : fragment.value)).join('')
    )
    .join('\n\n');
}

/** @type {FaqItem[]} */
export const homeFaq = [
  {
    question: 'What is Ward Program?',
    answer: [
      [
        text(
          'Ward Program is a web app for making the weekly digital sacrament meeting program (sometimes called a ward bulletin) for wards and branches of The Church of Jesus Christ of Latter-day Saints (LDS). A bishopric member, ward clerk, or executive secretary fills it in on a computer or phone in a few minutes, starting from a template, and members open a program made for their phones by scanning a QR code or tapping a private link. None of your congregation data is ever listed publicly.'
        )
      ]
    ],
    open: true
  },
  {
    question: 'How long does it take to make a program?',
    answer: [
      [
        text(
          'A few minutes. Start from a template, drag in the blocks your meeting needs, and type the names. Pick each hymn by number or title, and its link comes with it. Press Save and members see the program right away. You can do it all on a computer or on your phone. '
        ),
        link(LINKS.editorDemo, 'Try the editor demo'),
        text(' to see for yourself, with no account.')
      ]
    ]
  },
  {
    question: 'What does the program look like for members?',
    answer: [
      [
        text(
          "A program made for their phones: your ward's photo and name at the top, then the meeting in cards or with lines between the parts, and tabs for the agenda, announcements and contacts. Choose from six templates and change anything in them. Hymn numbers link to the hymn, and members can switch to dark mode. "
        ),
        link('/ward-program-templates', 'See every template'),
        text('.')
      ]
    ]
  },
  {
    question: 'Can I change a template, or make a Primary program or Christmas program?',
    answer: [
      [
        text(
          'Yes. A template only sets the starting look: cards, lines between the parts, and the photo. Everything in the program stays editable: add or remove blocks, rename any label, add headings, and drag blocks into a new order. Your names, hymns and headings stay when you switch templates. For a Primary program, Christmas program or any Sunday that does not follow the usual agenda, build the meeting the way it will happen, with narrations, songs with who is performing, directions for the congregation, and headings between the parts.'
        )
      ]
    ]
  },
  {
    question: 'How do members view the program on their phones?',
    answer: [
      [
        text(
          "Members scan the QR code posted in your chapel or foyer, or tap the private link you share with your ward. The digital program opens immediately in their phone's browser with no login or download required."
        )
      ]
    ]
  },
  {
    question: 'How much does Ward Program cost?',
    answer: [
      [
        text(
          `Ward Program costs ${PRICE.display} per ${PRICE.period} per ward, after a ${PRICE.trialDays}-day free trial with no credit card required. Members never pay: they view the program for free with no login. The subscription includes unlimited program editing, QR code generation, private sharing, and any number of editors. There are no hidden fees, no per-member charges, and no upsells. `
        ),
        link('/pricing', 'See pricing details'),
        text('.')
      ]
    ]
  },
  {
    question: "Why isn't Ward Program free?",
    answer: [
      [
        text(
          `Each ward's ${PRICE.display} a ${PRICE.period} pays for the servers, storage, and email that keep Ward Program running, and for the work that keeps making it better, like new templates and the phone editor. It also means no ads, no selling your data, and no public listings. It answers to your ward, not to advertisers.`
        )
      ]
    ]
  },
  {
    question: 'Can I sponsor Ward Program for my ward?',
    answer: [
      [
        text(
          `Yes. Many wards do exactly that. One subscription at ${PRICE.display} per ${PRICE.period} covers the whole ward, and members view the program for free with no login. Once you create the account, you can invite others to help edit, and only one paid subscription is needed.`
        )
      ]
    ]
  },
  {
    question: 'Is there a Ward Program app for iPhone or Android?',
    answer: [
      [
        text(
          "Ward Program is a web app that works right in the browser on any iPhone or Android phone, with nothing to download from the App Store or Google Play. Members can add it to their home screen so it opens in one tap each Sunday. Ward Program is made by Pull Clear Software and is not connected to App Store apps with similar names."
        )
      ]
    ]
  },
  {
    question: "Is my ward's information private and secure with Ward Program?",
    answer: [
      [
        text(
          "Yes. Ward Program does not publish your ward's data in a public directory. Each program lives at an unguessable link that you share through your QR code, and every program page tells search engines not to index it. Traffic is encrypted in transit over HTTPS. "
        ),
        link('/private-ward-program', 'Read how privacy works'),
        text('.')
      ]
    ]
  },
  {
    question: 'How is Ward Program different from WardBullet or other ward bulletin apps?',
    answer: [
      [
        text('The key difference is '),
        strong('privacy-first design'),
        text(
          '. WardBullet and Ward Bulletin App both offer a public search where anyone can look up a ward and open its program. Ward Program has no public directory: your program is reached only through your private link and QR code. Like them, it opens in any mobile browser with nothing to download and offers a QR code. Unlike them, it is a paid service rather than a free one. '
        ),
        link('/ward-bulletin-alternatives', 'See the full comparison'),
        text('.')
      ]
    ]
  },
  {
    question: 'How do I get started with Ward Program?',
    answer: [
      [
        text('Getting started usually takes 3 to 5 minutes. Visit the '),
        link(LINKS.signUp, 'sign-up page'),
        text(' to create your account, then use the editor to build your first sacrament meeting program. You can also '),
        link(LINKS.editorDemo, 'try the editor demo'),
        text(' to see how it works before signing up.')
      ]
    ]
  },
  {
    question: 'Who makes Ward Program?',
    answer: [
      [
        text('Ward Program is made by '),
        link(CREATOR.url, CREATOR.name),
        text(', owned and run by '),
        link(OWNER.url, OWNER.name),
        text('. It is not an official product of The Church of Jesus Christ of Latter-day Saints.')
      ]
    ]
  }
];

/** @type {FaqItem[]} */
export const pricingFaq = [
  {
    question: 'Is there a free trial of Ward Program?',
    answer: [[text(`Yes. Every ward gets a ${PRICE.trialDays}-day free trial with no credit card required. If you decide not to continue, there's nothing to cancel: the program simply goes offline when the trial ends.`)]]
  },
  {
    question: 'Do members have to pay to see the program?',
    answer: [[text("No. Members and visitors never pay. They scan the QR code or open the link in their phone's browser, with no download, account, or login. The ward's subscription is what keeps the program online.")]]
  },
  {
    question: 'What happens if the subscription lapses?',
    answer: [[text("The program page shows a message that it's currently unavailable, and members are asked to contact their ward. Your program and settings are kept, and it comes back as soon as billing is restored.")]]
  },
  {
    question: 'Is the Ward Program price per editor or per ward?',
    answer: [[text(`Per ward. One subscription at ${PRICE.display} per ${PRICE.period} covers the ward, and the person who creates the account can invite other leaders to help edit at no extra cost.`)]]
  },
  {
    question: 'Who usually pays for Ward Program?',
    answer: [[text('Often a single member sponsors it for the ward, or a member of the bishopric or ward council covers it. The person who signs up manages billing and can invite the ward clerk, executive secretary, or others to edit.')]]
  },
  {
    question: 'How do I start using Ward Program?',
    answer: [[text('Create an account on the '), link(LINKS.signUp, 'sign-up page'), text('. Setup usually takes 3 to 5 minutes. You can also '), link(LINKS.editorDemo, 'try the editor demo'), text(' first.')]]
  }
];
