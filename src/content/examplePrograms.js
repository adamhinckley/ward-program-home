import { APP_URL } from './site.js';

/**
 * Example programs for /example-ward-programs: one made-up ward per Latter-day Saint YouTube
 * channel. Each lives in the app as a marketing ward at /ward/<slug> (made by the one account
 * allowed to make example programs). Screenshots are in public/images/example-programs/, the top
 * 780x1040 of a 390px-wide phone screen at 2x.
 * @typedef {{ slug: string, ward: string, stake: string, channel: string, channelUrl: string }} ExampleProgram
 */

const IMAGE_DIR = '/images/example-programs';

/** @type {ExampleProgram[]} */
export const examplePrograms = [
  { slug: 'ward-radio-ward', ward: 'Ward Radio Ward', stake: 'Ward Radio Stake (Now Streaming)', channel: 'Ward Radio', channelUrl: 'https://www.youtube.com/@WARDRADIO' },
  { slug: 'stick-of-joseph-ward', ward: 'Stick of Joseph Ward', stake: 'Ezekiel 37 Stake', channel: 'The Stick of Joseph', channelUrl: 'https://www.youtube.com/@TheStickofJoseph' },
  { slug: 'thoughtful-faith-ward', ward: 'Thoughtful Faith Ward', stake: 'Steelman Stake', channel: 'Thoughtful Faith', channelUrl: 'https://www.youtube.com/@thoughtfulfaith2020' },
  { slug: 'lets-talk-ward', ward: 'Let’s Talk Ward', stake: 'Campus Quad Stake', channel: 'Let’s Talk w/ Hayden Carroll', channelUrl: 'https://www.youtube.com/@LetsTalk-HaydenCarroll' },
  { slug: 'all-those-in-favor-ward', ward: 'All Those in Favor Ward', stake: 'Uplifted Hand Stake', channel: 'All Those In Favor', channelUrl: 'https://www.youtube.com/@AllThoseInFavor' },
  { slug: 'informed-saints-ward', ward: 'Informed Saints Ward', stake: 'Peer Review Stake', channel: 'Informed Saints', channelUrl: 'https://www.youtube.com/@InformedSaintsPod' },
  { slug: 'keystone-ward', ward: 'Keystone Ward', stake: 'Arch Stake', channel: 'Keystone', channelUrl: 'https://www.youtube.com/@keystonelds' },
  { slug: 'hello-saints-ward', ward: 'Hello Saints Ward', stake: 'Curiosity Over Criticism Stake', channel: 'Hello Saints', channelUrl: 'https://www.youtube.com/@HelloSaints' },
  { slug: 'mormon-book-reviews-ward', ward: 'Mormon Book Reviews Ward', stake: 'Restoration Reading Stake', channel: 'Mormon Book Reviews', channelUrl: 'https://www.youtube.com/@MormonBookReviews' },
  { slug: 'saints-unscripted-ward', ward: 'Saints Unscripted Ward', stake: 'Let’s Talk in the Comments Stake', channel: 'Saints Unscripted', channelUrl: 'https://www.youtube.com/@SaintsUnscripted' },
  { slug: 'scripture-central-ward', ward: 'Scripture Central Ward', stake: 'KnoWhy Stake', channel: 'Scripture Central', channelUrl: 'https://www.youtube.com/@scripturecentralofficial' },
  { slug: 'fair-ward', ward: 'FAIR Ward', stake: 'Faithful Answers Stake', channel: 'FAIR', channelUrl: 'https://www.youtube.com/@fairldsorg' },
  { slug: 'cwic-ward', ward: 'Cwic Ward', stake: 'Signal Over Noise Stake', channel: 'Cwic Show', channelUrl: 'https://www.youtube.com/@CwicShow' },
  { slug: 'leading-saints-ward', ward: 'Leading Saints Ward', stake: 'Ward Council Stake', channel: 'Leading Saints', channelUrl: 'https://www.youtube.com/@LeadingSaints' },
  { slug: 'studio-c-ward', ward: 'Studio C Ward', stake: 'JK! Stake (Just Kidding)', channel: 'Studio C', channelUrl: 'https://www.youtube.com/@StudioCtv' },
  { slug: 'dont-miss-this-ward', ward: 'Don’t Miss This Ward', stake: 'People Mattah Stake', channel: 'Don’t Miss This', channelUrl: 'https://www.youtube.com/@DontMissThis' },
  { slug: 'follow-him-ward', ward: 'followHIM Ward', stake: 'Learn and Laugh Stake', channel: 'followHIM Podcast', channelUrl: 'https://www.youtube.com/@FollowHimPodcast' }
];

/** @param {ExampleProgram} program */
export const programUrl = (program) => `${APP_URL}/ward/${program.slug}`;

/** @param {ExampleProgram} program */
export const programShot = (program) => ({
  src: `${IMAGE_DIR}/${program.slug}.webp`,
  width: 780,
  height: 1040
});
