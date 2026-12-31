<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Figure from '../lib/Figure.svelte';
  import OutlineButton from '../lib/OutlineButton.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, videoObject, webPage, website } from '../lib/schema.js';
  import { editorDesktopVideo as video, videoFiles } from '../content/videos.js';
  import { shots } from '../content/tour.js';
  import { LINKS, PRICE } from '../content/site.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();

  const files = videoFiles(video);
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { aboutApp: false }), article(meta), videoObject(meta, video, files), crumbsFor(meta)]}
/>

<PageHeader
  title="A tour of Ward Program"
  intro="Every screen, what it's for, and what members see on Sunday."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<section aria-labelledby="tour-video-heading" class="article mx-auto box-content max-w-3xl px-4 pt-10 md:px-8 md:pt-12">
  <h2 id="tour-video-heading" class="!mt-0">Watch a program come together</h2>
  <figure class="mx-auto my-6 w-full">
    <video
      class="block aspect-[1560/1500] h-auto w-full rounded-xl border border-line bg-white shadow-md"
      controls
      playsinline
      preload="metadata"
      width={video.width}
      height={video.height}
      poster={files.poster}
      aria-describedby="tour-video-steps"
    >
      <source src={files.webm} type="video/webm" />
      <source src={files.mp4} type="video/mp4" />
      <a href={files.mp4}>Download the video</a>.
    </video>
    <figcaption class="mt-3 text-center text-sm text-muted">{video.name}. Under a minute, no sound, with a sample ward.</figcaption>
  </figure>
  <p>What happens in the video:</p>
  <ol id="tour-video-steps">
    <li>Scroll the program in the phone down to the talks.</li>
    <li>Drag the <strong>Speaker</strong> block from the blocks on the left into the phone. It opens so you can fill it in.</li>
    <li>Type the speaker's name and click the check mark.</li>
    <li>Drag the new talk by its <strong>Drag</strong> handle to move it above the musical number.</li>
    <li>Open <strong>Templates</strong> and choose <strong>Elegant</strong>. The names and hymns stay, and gold flourishes appear between the parts.</li>
    <li>Click <strong>Save</strong>, so members see the new program.</li>
    <li>Turn on <strong>Preview</strong> and scroll the program the way members will see it.</li>
  </ol>
</section>

<div class="mx-auto box-content max-w-3xl px-4 pt-6 md:px-8 md:pt-8">
  <div class="rounded-xl border border-warm-line bg-warm p-5 md:p-6">
    <p class="m-0 mb-4 text-base text-ink">Rather click around yourself? The editor demo is the real editor with a sample ward. No account needed, and nothing is saved.</p>
    <OutlineButton
      href={LINKS.editorDemo}
      text="Open the Editor Demo"
      variant="primary"
      size="md"
      cta="try_editor_demo"
      ctaLocation="tour_top"
    />
  </div>
</div>

<article class="article mx-auto box-content max-w-3xl px-4 pb-12 pt-2 md:px-8 md:pb-16">
  <h2>Sign up</h2>
  <p>Create an account with your email and a password. Your ward's {PRICE.trialDays}-day free trial starts right away, with no card. Other leaders don't sign up here: you invite them from <a href="#ward-admin">Ward Admin</a>.</p>
  <Figure {...shots.signUp} variant="medium" eager />

  <h2>Bulletin: build the program</h2>
  <p>The editor opens on <strong>Bulletin</strong>. Blocks are on the left, and your program is in the phone on the right.</p>
  <ul>
    <li>Drag a block into the phone to add it.</li>
    <li>Click a block's pencil to fill it in.</li>
    <li>Drag a block by its <strong>Drag</strong> handle to move it, or click the trash can to remove it.</li>
  </ul>
  <p>Most weeks you only change names and hymns, in the <strong>Leaders</strong>, <strong>Speaker</strong>, <strong>Prayer</strong>, and <strong>Music</strong> blocks.</p>
  <Figure {...shots.bulletin} />

  <h3>Templates</h3>
  <p><strong>Templates</strong> arranges the whole program for you. Your names, hymns, and headings stay. See <a href="/ward-program-templates">sacrament meeting program templates</a>.</p>
  <Figure {...shots.templates} />

  <h3>Preview</h3>
  <p>Turn on <strong>Preview</strong> to see the program as members will, with its tabs.</p>
  <Figure {...shots.preview} />

  <h2>Save and Share</h2>
  <p>Nothing reaches members until you click <strong>Save</strong>. <strong>Share</strong> has the program's link and a QR code to print or show on a slide. <strong>Print</strong> puts the same program on <a href="/printable-sacrament-meeting-program">one folded sheet of paper</a>.</p>
  <Figure {...shots.share} />

  <h2>Announcements</h2>
  <p>Write the week's announcements. The phone shows what members see as you type. Pick how you edit:</p>
  <ul>
    <li><strong>Single page</strong>: one page, like a document.</li>
    <li><strong>Sections</strong>: a card for each topic. Members open the ones they want.</li>
  </ul>
  <Figure {...shots.announcementsPage} />
  <Figure {...shots.announcementsSections} />

  <h2>Contacts</h2>
  <p>The ward leaders members can call or text. Click a contact to edit it. Drag the handle to change the order.</p>
  <Figure {...shots.contacts} />
  <Figure {...shots.contactEdit} />

  <h2 id="ward-admin" class="scroll-mt-20">Ward Admin</h2>
  <p>Only the account that created the ward sees this page. It has the trial or subscription, everyone who can edit, the program link, an invite form for another leader, and billing.</p>
  <Figure {...shots.wardAdmin} />

  <h2>What's new, Contact Us, and your settings</h2>
  <p><strong>What's new</strong> lists recent changes. <strong>Contact Us</strong> sends us a question, bug, or idea. The gear next to your email switches between light and dark mode, and signs you out.</p>
  <Figure {...shots.whatsNew} />
  <Figure {...shots.contactUs} />
  <Figure {...shots.accountMenu} />

  <h2>On your phone</h2>
  <p>On a phone the editor has its own layout. <strong>Fill in</strong> lists every name and hymn, and <strong>Arrange</strong> moves blocks. See <a href="/edit-ward-program-on-phone">editing on your phone</a>.</p>
  <div class="grid gap-x-6 sm:grid-cols-2">
    <Figure {...shots.fillIn} variant="phone" />
    <Figure {...shots.arrange} variant="phone" />
  </div>

  <h2>What members see</h2>
  <p>Members scan the QR code or tap the link. The program opens in their browser, with no app and no login. Tabs at the bottom switch between the agenda, announcements, and contacts. <strong>Settings</strong> has dark mode, sharing, and Add to Home Screen.</p>
  <div class="grid gap-x-6 sm:grid-cols-2">
    <Figure {...shots.programAgenda} variant="phone" />
    <Figure {...shots.programAnnouncements} variant="phone" />
    <Figure {...shots.programContacts} variant="phone" />
    <Figure {...shots.programSettings} variant="phone" />
  </div>
  <p>Try it on your phone: open the <a href={LINKS.programDemo} data-cta="view_program_demo" data-cta-location="tour_bottom">program demo</a>.</p>
</article>

<RelatedLinks path={meta.path} />

<CtaBand location="tour_cta" heading="Now try it yourself" body="Open the editor and move something. You don't need an account, and you can't break anything." />
