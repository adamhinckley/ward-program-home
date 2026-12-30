import { link, text } from './faq.js';
import { LEGAL } from './site.js';

/** @type {import('./faq.js').FaqItem[]} */
export const qrCodeFaq = [
  {
    question: 'Do we need to print a new QR code each week?',
    answer: [[text("Not with Ward Program. The code holds your ward's link, and that link doesn't change. Change the names, hymns, or template as often as you like, and the printed code still works.")]]
  },
  {
    question: 'What do members see if we haven\'t updated the program yet?',
    answer: [[text('The last program you saved. Save the new one before Sunday and the same code opens it.')]]
  },
  {
    question: 'Can someone open the bulletin from home?',
    answer: [[text('Yes. The QR code and the link open the same page, so you can send the link to members who are traveling or at home. Anyone who has either one can read the program.')]]
  },
  {
    question: 'Will the old code work if we switch to a different tool?',
    answer: [[text("No. Each tool has its own link, so you'd print a new code. Take down the old sign when you do.")]]
  },
  {
    question: 'Does the code still work if our subscription ends?',
    answer: [
      [
        text(`The page says the program isn't available right now. Your ward's program is kept for ${LEGAL.inactiveRetentionMonths} months. Subscribe again in that time and the same printed code works. `),
        link('/pricing', 'See pricing'),
        text('.')
      ]
    ]
  }
];
