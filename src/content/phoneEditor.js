/** Screenshots for /edit-ward-program-on-phone, in public/images/phone-editor/. */
const IMAGE_DIR = '/images/phone-editor';

/** @typedef {{ src: string, width: number, height: number, alt: string, caption: string }} Shot */

/** @type {Record<string, Shot>} */
export const shots = {
  before: {
    src: `${IMAGE_DIR}/before-editor.webp`,
    width: 720,
    height: 1560,
    alt: 'The old editor on a phone: Share and Save buttons at the top, an Edit and Preview switch, then the program in a phone frame, where the Image block fills the screen with its image, an Image URL box, and two switches, and the Center Text block starts below it.',
    caption: 'Before: the desktop editor squeezed onto a phone.'
  },
  fillIn: {
    src: `${IMAGE_DIR}/fill-in.webp`,
    width: 720,
    height: 1560,
    alt: 'The new phone editor on Fill in: a navy header with the date, the ward name, and a Preview button, a Fill in and Arrange switch, a note that every name is filled in, Image and Center Text rows with a Change button, the date, and the Presiding block with its name box. Tabs for Program, Announcements, Contacts, and More run along the bottom.',
    caption: 'After: the new phone layout.'
  },
  arrange: {
    src: `${IMAGE_DIR}/arrange.webp`,
    width: 720,
    height: 1560,
    alt: 'Arrange in the phone editor: a list of blocks (Image, Center Text, Date, Presiding, Conducting, Chorister, Accompanist, Opening Hymn, Opening Prayer), each with the name or hymn under it, a red remove button on the left, and a drag handle on the right.',
    caption: 'Arrange: drag to move, or remove a block.'
  },
  saveBar: {
    src: `${IMAGE_DIR}/save-bar.webp`,
    width: 720,
    height: 1560,
    alt: 'Fill in with "President Thomas Hall" typed in the Presiding box, and a navy bar above the tabs that says "Not saved yet" with a Save button.',
    caption: 'The Save bar shows when something isn\'t saved.'
  },
  preview: {
    src: `${IMAGE_DIR}/preview.webp`,
    width: 720,
    height: 1560,
    alt: 'Preview over the editor, titled "What members see after you save" with a Done button: the program with its image, Maple Grove Ward, the date, and President Thomas Hall presiding.',
    caption: 'Preview shows your changes before you save.'
  }
};
