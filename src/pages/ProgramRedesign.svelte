<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Faq from '../lib/Faq.svelte';
  import Figure from '../lib/Figure.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { programRedesignFaq, shots } from '../content/programRedesign.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { faq: programRedesignFaq, aboutApp: false }), article(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="The redesigned ward program"
  intro="The program members open on their phones has a new look: bottom tabs, an agenda split into cards, and a few updates in the editor."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<article class="article mx-auto box-content max-w-3xl px-4 py-12 md:px-8 md:py-16">
  <aside aria-label="Availability" class="rounded-xl border border-warm-line bg-warm px-5 py-4 text-base leading-relaxed text-ink-soft">
    <p class="m-0!"><strong>Rolling out ward by ward.</strong> The redesign is turning on a few wards at a time, so yours may not have it yet. You'll know it's on when the Divider block in your editor changes to Gap and Program Header replaces Date. To ask about your ward, send a note from Contact Us in the editor.</p>
  </aside>

  <h2>What members see</h2>
  <p>Four tabs along the bottom of the screen switch between Agenda, Announcements, Contacts, and Settings.</p>
  <Figure {...shots.agendaTextOnImage} variant="phone" eager />

  <h3>Agenda</h3>
  <p>Your image sits at the top with your ward name (or another title) and the date. Below them, the meeting is arranged in cards, with an icon next to each hymn, prayer, or talk.</p>
  <ul>
    <li><strong>Hymns</strong> show their number. If you picked a hymn from the editor's search, tapping the number opens it.</li>
    <li><strong>Musical numbers</strong> list the performers under the title.</li>
    <li><strong>Music notes</strong>, like "The congregation joins on verse 3," appear under a hymn or musical number when you type them in the Music block's Directions box.</li>
    <li><strong>Leaders</strong> (presiding, conducting, chorister, and accompanist) appear in a two-column grid.</li>
  </ul>

  <h3>Announcements</h3>
  <p>Announcements match the editor you use. With <strong>Sections</strong>, each section is a card members tap to open. With <strong>Single page</strong>, they see everything on one page.</p>
  <div class="grid gap-x-6 sm:grid-cols-2">
    <Figure {...shots.announcementsSections} variant="phone" />
    <Figure {...shots.announcementsPage} variant="phone" />
  </div>
  <p>Pictures show in both. Empty sections stay hidden until you fill them in.</p>

  <h3>Contacts</h3>
  <p>Contacts lists each leader with buttons to text or call. Longer lists get a search box.</p>
  <Figure {...shots.contacts} variant="phone" />

  <h3>Settings</h3>
  <p>Members can pick Light, Dark, or Auto (to match their phone). Settings also shows a QR code for someone sitting nearby to scan, buttons to share or copy the link, and <strong>Add to Home Screen</strong> for next Sunday.</p>
  <Figure {...shots.settingsDark} variant="phone" />

  <h2>Start a new card with a Gap</h2>
  <p>In the editor, the Divider block is now called <strong>Gap</strong>. Each Gap starts a new card, and nothing else does. With no Gaps, the whole agenda stays on one card. If your program already had Dividers, they are Gaps now, so you can move or delete them until the cards break where you want.</p>
  <p>To split a card, drag a <strong>Gap</strong> from Program blocks onto the phone canvas right above where the new card should begin. For example, <strong>Center Text</strong> is now focused on section headings and other centered text. Put a Gap above Ward Business to start a new card there instead of keeping it with the opening hymn and prayer.</p>
  <Figure {...shots.gapComparison} />
  <p>A card that holds only names (a Leaders block or Split Text rows) displays them side by side in two columns. Any other card lists items down a timeline with icons, and a Leaders block inside that card shows as a small grid beside its icon.</p>

  <h2>Leaders, Speaker, and Prayer blocks</h2>
  <p>Three blocks give the agenda the right layout and icons:</p>
  <ul>
    <li><strong>Leaders</strong> puts presiding, conducting, chorister, and accompanist in one block. You can rename any label (such as Accompanist to Organist), and blank rows stay hidden.</li>
    <li><strong>Speaker</strong> gives each talk a speaker icon.</li>
    <li><strong>Prayer</strong> gives opening and closing prayers a prayer icon.</li>
  </ul>
  <p>Existing Split Text rows get the same icons if their label includes Prayer, Invocation, Benediction, Speaker, Talk, or Testimony.</p>
  <Figure {...shots.editorBlocks} />

  <h2>Put a title on the image</h2>
  <p>You can place a title and the date over the bottom edge of the image, or keep them below it as before. The title can be anything: your ward name most weeks, or "Primary Program" or "Ward Conference" for a special Sunday.</p>
  <div class="grid gap-x-6 sm:grid-cols-2">
    <Figure {...shots.agendaTextOnImage} variant="phone" caption="Your ward name on the image." />
    <Figure {...shots.agendaPrimaryProgram} variant="phone" />
  </div>
  <ol>
    <li>On the Bulletin page, click the pencil button on the <strong>Image</strong> block.</li>
    <li>Turn on <strong>Show text on the image</strong> and type your ward name or a title for the day.</li>
    <li>Turn on <strong>Show the date on the image</strong>, or leave it off. It uses your Date block's date, or the program's Sunday if there isn't one.</li>
    <li>Delete any Program Header, Center Text, or Date block at the top that's now on the image, then click <strong>Save</strong>.</li>
  </ol>
  <Figure {...shots.imageSettings} variant="medium" />
  <p>Prefer the title and date below the image? Leave both switches off and drag a <strong>Program Header</strong> block right under the Image block. It keeps your ward name and a <strong>Show date</strong> switch (on by default, using the program's Sunday) in one block, replacing the separate Date block in Program blocks while keeping any existing Date blocks working. <strong>Center Text</strong> stays focused on section headings like Ward Business.</p>
  <Figure {...shots.programHeaderSettings} variant="medium" />
  <Figure {...shots.agendaNameBelowImage} variant="phone" />

  <h2>Check it in Preview mode</h2>
  <p>Turn on <strong>Preview mode</strong> at the top of the Bulletin page to check your changes before you save. All four tabs work inside the preview, though Settings shows only Light, Dark, and Auto. The "What members see" previews on Announcements and Contacts use the new layout too.</p>
  <Figure {...shots.previewMode} />

  <p>New to putting the program together? See <a href="/how-to-make-a-sacrament-meeting-program">how to make a sacrament meeting program</a> for the usual meeting order and what to include.</p>
</article>

<section aria-labelledby="redesign-faq-heading" class="mx-auto box-content max-w-3xl px-4 pb-16 md:px-8">
  <h2 id="redesign-faq-heading" class="mt-0 mb-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">Frequently asked questions</h2>
  <Faq items={programRedesignFaq} />
</section>

<CtaBand location="redesign_cta" />
