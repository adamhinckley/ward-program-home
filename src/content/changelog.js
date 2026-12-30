/**
 * The public changelog on /whats-new, newest first. Add a release when a change that admins or
 * members can see reaches production, dated the day it went live there. Take it from the app's
 * What's new notes (ward-program: utils/releaseNotes.ts) or its git history. Leave out anything
 * behind a feature flag, and security fixes and billing incidents. Bump whatsNew.updated in meta.js.
 * @typedef {{ date: string, title: string, items: string[], link?: { href: string, label: string } }} Release
 */

/** @type {Release[]} */
export const releases = [
  {
    // Set this to the day printing reaches production.
    date: '2026-12-29',
    title: 'Paper programs',
    items: [
      "Print turns this week's program into a folded paper one: one sheet, both sides, folded in half.",
      'The picture, ward name, and date go on the front, the agenda and announcements inside, and contacts on the back.',
      'Leave things off, or shorten an announcement for paper only. The program on phones stays the same.',
      'Print it, or download a PDF to print later.'
    ],
    link: { href: '/printable-sacrament-meeting-program', label: 'Watch how to print it' }
  },
  {
    date: '2026-12-22',
    title: 'Long programs are easier to read in the editor',
    items: ['On a computer, each block in the editor shows its name and a one-line summary, so a long program is easier to read through.']
  },
  {
    date: '2026-12-15',
    title: 'Templates, lines, and editing on your phone',
    items: [
      'Six templates to start from. Your names and hymns stay when you switch.',
      'Dividers can draw a line between the parts of the meeting, from a soft line to a gold flourish.',
      'The editor has its own phone layout: fill in names and hymns, move blocks, preview, and save.',
      'Agenda Items can sit between cards in large text, for parts like a Christmas narration.',
      'Musical numbers show the title first, with details under it.'
    ],
    link: { href: '/ward-program-templates', label: 'See the templates' }
  },
  {
    date: '2026-12-08',
    title: 'A new look for the program members see',
    items: [
      'Tabs along the bottom switch between the agenda, announcements, contacts, and settings.',
      'The agenda is arranged in cards, and contacts have buttons to call or text.',
      'You can show the ward name and date on the photo at the top.',
      'QR codes and links stayed the same.'
    ],
    link: { href: '/redesigned-ward-program', label: 'What members see' }
  },
  {
    date: '2026-11-28',
    title: 'Better program blocks',
    items: [
      'One Leaders block for presiding, conducting, chorister, and accompanist.',
      'Speaker and Prayer blocks, so you only type the name.',
      'Directions under a hymn or musical number, such as "Everyone joins on verse 3".',
      'Share, next to Save, has the program link and the QR code.'
    ]
  },
  {
    date: '2026-11-26',
    title: 'A new editor',
    items: [
      'A sidebar keeps the bulletin, announcements, and contacts one click away.',
      'Write announcements as one page or in sections.',
      'Contacts are a simple list, and phone numbers are checked before you save.',
      'Send a question or idea from the Contact Us page.'
    ],
    link: { href: '/ward-program-tour', label: 'Tour every screen' }
  },
  {
    date: '2026-11-25',
    title: "Children's Songbook",
    items: ["Choose any Children's Songbook song for the program, linked to the song."]
  },
  {
    date: '2026-07-25',
    title: 'New hymns',
    items: ['More hymns from "Hymns—For Home and Church" in the hymn list.']
  },
  {
    date: '2026-02-24',
    title: 'Home screen and sharing',
    items: [
      'Members can add the program to their home screen.',
      "The program's menu has a QR code, so one member can share it with another."
    ]
  },
  {
    date: '2025-02-01',
    title: 'Images in announcements',
    items: ['Add pictures to ward announcements.']
  }
];
