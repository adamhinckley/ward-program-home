/** Screenshots for /ward-program-tour (and the home page's editor demo section), in public/images/tour/. */
const IMAGE_DIR = '/images/tour';

/** @typedef {{ src: string, width: number, height: number, alt: string, caption: string }} Shot */

/** @param {string} name @param {string} alt @param {string} caption @returns {Shot} */
const desktop = (name, alt, caption) => ({ src: `${IMAGE_DIR}/${name}.webp`, width: 1600, height: 1000, alt, caption });

/** @param {string} name @param {string} alt @param {string} caption @returns {Shot} */
const phone = (name, alt, caption) => ({ src: `${IMAGE_DIR}/${name}.webp`, width: 780, height: 1688, alt, caption });

/** @type {Record<string, Shot>} */
export const shots = {
  signUp: {
    src: `${IMAGE_DIR}/sign-up.webp`,
    width: 920,
    height: 900,
    alt: 'The Create an account page: Email, Password, and Verify Password boxes, a checkbox saying you are creating a new account for your ward rather than joining one, and a Sign Up button.',
    caption: 'Sign up once for your ward.'
  },
  bulletin: desktop(
    'bulletin',
    'The Bulletin page of the editor. A navy sidebar lists Bulletin, Announcements, Contacts, Ward Admin, and Contact Us. In the middle are a Preview switch and Templates side by side, then nine program blocks: Image, Program Header, Agenda Item, Divider, Leaders, Speaker, Prayer, Music, and Assignment. On the right, a phone shows the program\'s blocks (the date, a Leaders block with presiding, conducting, chorister, and accompanist, the opening hymn, and the opening prayer), each with Drag and a trash can, and a pencil on the ones you edit.',
    'Bulletin: blocks on the left, your program on the right.'
  ),
  templates: desktop(
    'templates',
    'The Templates dialog over the editor: sketches of six layouts, starting with Simple, Sections, and Fine lines, with Cancel and Use Simple buttons.',
    'Templates: pick a layout. Your names and hymns stay.'
  ),
  preview: desktop(
    'preview',
    'The Bulletin page with Preview on. The phone shows the program as members see it: a photo, Maple Grove Ward, December 20, 2026, the leaders, and tabs for Agenda, Announcements, Contacts, and Settings.',
    'Preview: the program as members will see it.'
  ),
  share: desktop(
    'share',
    'The Share the program dialog: the program\'s private link with a Copy button, a QR code, and Done and Download QR image buttons.',
    'Share: the link and a QR code for the chapel.'
  ),
  announcementsPage: desktop(
    'announcements-page',
    'The Announcements page on Single page: a formatting toolbar above one document with Ward Announcements, Relief Society, Elders Quorum, and Youth. The phone beside it shows the same announcements.',
    'Announcements, as a single page.'
  ),
  announcementsSections: desktop(
    'announcements-sections',
    'The Announcements page on Sections, with an Add section button: a card each for Ward Announcements, Relief Society, Elders Quorum, and Youth, with up, down, and delete buttons. The phone shows four topics members can open.',
    'Announcements, as sections.'
  ),
  contacts: desktop(
    'contacts',
    'The Contacts page: a list of ward leaders with their callings and phone numbers, an Add contact button, and the phone showing the members\' Contacts tab with call and text buttons.',
    'Contacts: who members can call or text.'
  ),
  contactEdit: desktop(
    'contact-edit',
    'The Edit contact dialog for the bishop: Calling, Name, and Phone boxes, a preview of what members see, and Remove, Cancel, and Update contact buttons.',
    'Edit a contact.'
  ),
  wardAdmin: desktop(
    'ward-admin',
    'The Ward Admin page: tiles for Subscription (free trial), Admins (2), and Pending invites (0). Below, People lists the two editors with their roles, and on the right are the ward program link, an Invite an admin form, and Billing.',
    'Ward Admin: editors, invites, and billing.'
  ),
  whatsNew: desktop(
    'whats-new',
    'The What\'s new panel open over the editor, with All, New, Improved, and Fixed filters and recent changes such as Agenda Items between cards, Musical numbers show their title first, and Start from a template.',
    'What\'s new.'
  ),
  contactUs: desktop(
    'contact-us',
    'The Contact Us page: choices for Question, Report a bug, Feature idea, and Billing, then email, name, phone, subject, and message boxes.',
    'Contact Us.'
  ),
  accountMenu: desktop(
    'account-menu',
    'The account menu open from the bottom of the sidebar: the email you are signed in with, Light, Dark, and System appearance, Sign out, and links to the Terms of Service and Privacy Policy.',
    'Your settings: light or dark mode, and Sign out.'
  ),
  fillIn: {
    src: `${IMAGE_DIR}/fill-in.webp`,
    width: 720,
    height: 1560,
    alt: 'The phone editor on Fill in: a navy header with the date, the ward name, and a Preview button, a Fill in and Arrange switch, a note that every name is filled in, Image and Program Header rows with a Change button, the date, and the Leaders block with a label and name box for each leader. A plus button between blocks adds one. Tabs for Program, Announcements, Contacts, and More run along the bottom.',
    caption: 'Fill in: every name and hymn in one list.'
  },
  arrange: {
    src: `${IMAGE_DIR}/arrange.webp`,
    width: 720,
    height: 1560,
    alt: 'Arrange in the phone editor, with a Templates button: a list of blocks (Image, Program Header, Date, Leaders, Opening Hymn, Opening Prayer, Agenda Item, Sacrament Hymn), each with its details under it, a red remove button on the left, a drag handle on the right, and a plus button between blocks.',
    caption: 'Arrange: drag to move, or remove a block.'
  },
  programAgenda: phone(
    'program-agenda',
    'The program on a phone: a photo, Maple Grove Ward, December 20, 2026, then the leaders, opening hymn 5 with a link, the opening prayer, Ward Business, the sacrament hymn, and Administration of the Sacrament. Tabs for Agenda, Announcements (4), Contacts, and Settings run along the bottom.',
    'Agenda.'
  ),
  programAnnouncements: phone(
    'program-announcements',
    'The Announcements tab on a phone: four topics (Ward Announcements, Relief Society, Elders Quorum, Youth) that open when tapped, and an Expand all button.',
    'Announcements.'
  ),
  programContacts: phone(
    'program-contacts',
    'The Contacts tab on a phone: a search box, then ward leaders with their callings and numbers, each with a text and a call button.',
    'Contacts.'
  ),
  programSettings: phone(
    'program-settings',
    'The Appearance and sharing sheet on a phone: Light, Dark, and Auto, a QR code with Share and Copy link buttons, and Add to Home Screen.',
    'Settings.'
  )
};

/** The home page's "Try the editor" image. */
export const editorShot = shots.bulletin;
