// Screen recordings of the real app (the public demo), shown on the home page and the tour.
// Files live in public/videos/ and are cached for a year (vercel.json), so a re-recording must
// get a new version in its file names (-v2, -v3, ...): never replace a file in place.

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   description: string,
 *   label: string,
 *   base: string,
 *   width: number,
 *   height: number,
 *   seconds: number,
 *   uploadDate: string,
 *   mp4Url?: string,
 *   youtubeId?: string
 * }} Video
 */

/** @param {Video} video `mp4Url` is the full address of an mp4 kept outside this repo. */
export const videoFiles = (video) => ({
  mp4: video.mp4Url || `/videos/${video.base}.mp4`,
  webm: `/videos/${video.base}.webm`,
  poster: `/videos/${video.base}.webp`
});

/** @type {Video} */
export const editorDesktopVideo = {
  id: 'editor-desktop',
  name: 'Making a sacrament meeting program in Ward Program',
  description:
    'Making a sacrament meeting program (ward bulletin) in the Ward Program editor on a computer: drag a Speaker block into the program, type the name, drag the talk into a new place, switch to the Elegant template, save, and preview the program members will see.',
  label:
    'The editor on a computer: dragging in a speaker, typing a name, dragging the talk into a new place, choosing the Elegant template, saving, and previewing the program.',
  base: 'editor-desktop-v3',
  width: 1560,
  height: 1500,
  seconds: 43,
  uploadDate: '2026-12-30'
};

/** @type {Video} */
export const editorPhoneVideo = {
  id: 'editor-phone',
  name: 'Editing a ward program on a phone',
  description:
    'The Ward Program editor on a phone: add a speaker with the plus button, type the name, drag the talk below the musical number in Arrange, save, and preview the program.',
  label:
    'The editor on a phone: adding a speaker with the plus button, typing a name, dragging the talk below the musical number, saving, and previewing the program.',
  base: 'editor-phone-v2',
  width: 600,
  height: 1298,
  seconds: 38,
  uploadDate: '2026-12-17'
};

/** @type {Video} */
export const programPhoneVideo = {
  id: 'program-phone',
  name: 'The ward program members see on their phones',
  description:
    'The program members open on their phones: the agenda, announcements, contacts, and dark mode in Settings.',
  label:
    'The program on a phone: scrolling the agenda, opening announcements and contacts, and switching to dark mode.',
  base: 'program-phone-v1',
  width: 600,
  height: 1298,
  seconds: 30,
  uploadDate: '2026-12-17'
};

/** @type {Video} */
export const specialSundayVideo = {
  id: 'special-sunday',
  name: 'A Christmas program in Ward Program',
  description:
    'Building a Christmas sacrament meeting program from the usual blocks: a Christmas Program heading between cards, narrations, congregational hymns, the ward choir, a solo, and the Primary children.',
  label:
    'The editor on a phone: adding a Christmas Program heading between cards, renaming a talk to a narration from Luke 2, saving, then previewing a Christmas program with congregational hymns, narrations, the ward choir, a cello solo, the Primary children, and Joy to the World.',
  base: 'special-sunday-phone-v2',
  width: 600,
  height: 1298,
  seconds: 34,
  uploadDate: '2026-12-17'
};

/**
 * The narrated print tutorial. It's on YouTube too, but the page plays our own copy: YouTube's
 * player puts a dark gradient, title and buttons over the video, and loads Google's scripts.
 * mp4 only. Captions are part of the picture.
 * The mp4 is too big for Git, so it's in Cloudflare R2 and `mp4Url` is its public address.
 * Without `mp4Url` the page uses the ignored local file, and a build without that file fails.
 * @type {Video}
 */
export const printVideo = {
  id: 'print',
  name: 'How to print a ward bulletin that fits on one sheet of paper',
  description:
    'How to print a folded sacrament meeting program (ward bulletin) from the same program members open on their phones: leave off pictures, shorten announcements for paper only, add the QR code, print two-sided, and fold.',
  label: 'How to print a ward bulletin that fits on one sheet of paper',
  base: 'print-tutorial-v1',
  mp4Url: 'https://media.wardprogram.com/print-tutorial-v1.mp4',
  width: 1920,
  height: 1080,
  seconds: 129,
  uploadDate: '2026-12-29',
  youtubeId: 'VJEf8tjmixw'
};
