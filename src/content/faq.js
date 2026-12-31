import { CREATOR, LEGAL, OWNER, PRICE } from './site.js';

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
          'A web app for making your ward bulletin, also called the sacrament meeting program, for wards and branches of The Church of Jesus Christ of Latter-day Saints (LDS). A bishopric member, clerk, or executive secretary fills it in on a computer or phone. Members open it on their phones by scanning a QR code or tapping a private link, and the same program prints as a folded paper copy.'
        )
      ]
    ],
    open: true
  },
  {
    question: 'Does the QR code change every week?',
    answer: [
      [
        text(
          'No. Your ward has one QR code and one link, and they stay the same. Print the code once and it always opens the current program. Save a change, and members see it the next time they open the program. '
        ),
        link('/ward-bulletin-qr-code', 'More about the ward bulletin QR code'),
        text('.')
      ]
    ]
  },
  {
    question: 'Do members need an app or a login?',
    answer: [
      [
        text(
          "No. The program opens in the browser on any iPhone or Android phone. Members can add it to their home screen so it opens in one tap. Ward Program isn't in the App Store or Google Play, and it isn't connected to app-store apps with similar names."
        )
      ]
    ]
  },
  {
    question: "Who can see our ward's program?",
    answer: [
      [
        text(
          "Anyone who has the link or scans the QR code, like a paper program in the chapel. There is no public list or search of wards, each link is long and random, and program pages tell search engines not to index them. Programs don't have a password, so leave out anything you wouldn't print. "
        ),
        link('/private-ward-program', 'Read how privacy works'),
        text('.')
      ]
    ]
  },
  {
    question: "Why can't I search for my ward's program?",
    answer: [
      [
        text(
          "We left it out on purpose. A program lists who is speaking and often leaders' phone numbers, and some people wish Latter-day Saints harm. The Church keeps ward directories private, and a bulletin app shouldn't undo that. Members open the program from the QR code in the chapel or a link the ward sends. "
        ),
        link('/why-no-ward-search', 'Read why there is no ward search'),
        text('.')
      ]
    ]
  },
  {
    question: 'How much does Ward Program cost?',
    answer: [
      [
        text(
          `${PRICE.display} a ${PRICE.period} for the whole ward, after a ${PRICE.trialDays}-day free trial with no credit card. Every editor is included, and members never pay. `
        ),
        link('/pricing', 'See pricing'),
        text('.')
      ]
    ]
  },
  {
    question: 'Can we print paper programs too?',
    answer: [
      [
        text(
          'Yes. The program you made for phones also prints on one letter-size sheet, both sides, folded in half. The picture, ward name, and date go on the front, the agenda and announcements inside, and contacts on the back with the QR code. You see it before you print, can leave things off, and can download a PDF. '
        ),
        link('/printable-sacrament-meeting-program', 'See the printable program'),
        text('.')
      ]
    ]
  },
  {
    question: 'What happens when the trial or subscription ends?',
    answer: [
      [
        text(
          `The program goes offline, and anyone who scans the code sees a message that it isn't available right now. Your ward's program is kept for ${LEGAL.inactiveRetentionMonths} months. Subscribe in that time and the same program, link, and QR code work again. If you cancel a paid subscription, the program stays online until the end of the month you paid for.`
        )
      ]
    ]
  },
  {
    question: 'Can I make a Primary program or Christmas program?',
    answer: [
      [
        text(
          'Yes. Nothing is locked: add or remove blocks, rename any label, add headings, and drag things into order. Build the meeting the way it will happen, with narrations, songs with who is performing, and directions for the congregation.'
        )
      ]
    ]
  },
  {
    question: 'How is Ward Program different from Ward Agenda, WardBullet, and other ward bulletin apps?',
    answer: [
      [
        text(
          `Ward Program does one thing: a program that's easy to make and good to look at, on phones and on paper, with no public list of wards. It costs ${PRICE.display} a ${PRICE.period}. Many others are free. Ward Agenda also helps run the bishopric's week, and WardBullet has a public search for wards. `
        ),
        link('/ward-bulletin-alternatives', 'Compare ward bulletin apps'),
        text('.')
      ]
    ]
  },
  {
    question: `Where does the ${PRICE.display} go?`,
    answer: [
      [
        text(
          "To the servers, storage, and email that keep your program online, and to the work of looking after Ward Program and improving it. Free tools have those costs too, and often one person covers them. We charge a little so Ward Program can last. There are no ads, and we don't sell your data. "
        ),
        link('/whats-new', "See what's new"),
        text('.')
      ]
    ]
  },
  {
    question: 'Who makes Ward Program? Is it an official Church product?',
    answer: [
      [
        text('Ward Program is made by '),
        link(CREATOR.url, CREATOR.name),
        text(', owned and run by '),
        link(OWNER.url, OWNER.name),
        text('. It is independent, and not an official product of The Church of Jesus Christ of Latter-day Saints.')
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
    question: 'What happens if the subscription ends?',
    answer: [[text(`Members who scan the code see a message that the program isn't available right now. Your ward's program is kept for ${LEGAL.inactiveRetentionMonths} months, and it comes back at the same link and QR code as soon as the ward subscribes again.`)]]
  },
  {
    question: 'Is the Ward Program price per editor or per ward?',
    answer: [[text(`Per ward. One subscription at ${PRICE.display} per ${PRICE.period} covers the ward, and the person who creates the account can invite other leaders to help edit at no extra cost.`)]]
  },
  {
    question: 'Who pays for Ward Program?',
    answer: [[text("That's up to your ward. One member can sponsor it, or a member of the bishopric or ward council can cover it. The person who signs up manages billing and can invite the ward clerk, executive secretary, or others to edit.")]]
  },
  {
    question: 'Is printing extra?',
    answer: [[text("No. Printing paper programs and downloading a PDF are part of the trial and the subscription. "), link('/printable-sacrament-meeting-program', 'See the printed program'), text('.')]]
  }
];
