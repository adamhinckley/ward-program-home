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
  intro="The program members open on their phones has a new design: a tab bar along the bottom, the agenda on cards, and announcements and contacts that are easier to use. Here is what members see, and how to arrange your program for it."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<article class="article mx-auto box-content max-w-3xl px-4 py-12 md:px-8 md:py-16">
  <aside aria-label="Availability" class="rounded-xl border border-warm-line bg-warm px-5 py-4 text-base leading-relaxed text-ink-soft">
    <p class="m-0!"><strong>Rolling out gradually.</strong> The redesign is turning on for wards a few at a time, so your ward may not have it yet. You'll know it's on when the Divider block in your editor is called Gap. To ask about it for your ward, send a note from the Contact Us page in the editor.</p>
  </aside>

  <h2>What members see</h2>
  <p>Members open the program the same way as before: they scan the QR code in the chapel or tap the link, with nothing to install and nothing to sign in to. What's new is the layout. Four buttons along the bottom of the screen switch between Agenda, Announcements, Contacts and Settings. The Announcements button shows how many topics there are this week.</p>
  <Figure {...shots.agendaTextOnImage} variant="phone" eager />

  <h3>The agenda, on cards</h3>
  <p>The image, ward name and date at the top of your program sit above everything else. Below them, the meeting is shown on cards, and each part has an icon, so members can tell a hymn from a prayer or a talk at a glance.</p>
  <ul>
    <li><strong>Hymns</strong> show their number. When you pick a hymn from the hymn search in the editor, tapping its number opens the hymn.</li>
    <li><strong>Musical numbers</strong> list the performers under the title.</li>
    <li><strong>Music notes</strong>, such as "The congregation joins on verse 3," show under a hymn or musical number. Type them in the Music block's Directions box.</li>
    <li><strong>Leaders</strong> (presiding, conducting, chorister and accompanist) show in a compact two-column grid.</li>
  </ul>

  <h3>Announcements and contacts</h3>
  <p>Announcements are grouped by topic. Each section of your announcements becomes a card with its heading and the first line or two. Members tap a topic to read the rest, or tap Expand all.</p>
  <p>Contacts lists each leader with a button to call and a button to text. When your ward lists more than five contacts, a search box at the top finds people by name or calling.</p>
  <div class="grid gap-x-6 sm:grid-cols-2">
    <Figure {...shots.announcements} variant="phone" />
    <Figure {...shots.contacts} variant="phone" />
  </div>

  <h3>Settings: light or dark, and sharing</h3>
  <p>Settings lets each member choose a light or dark screen, or Auto to follow their phone. It also shows a QR code that someone nearby can scan, buttons to share or copy the link, and Add to Home Screen, so the program is one tap away next Sunday.</p>
  <Figure {...shots.settingsDark} variant="phone" />

  <h2>Start a new card with a Gap</h2>
  <p>In the editor, the Divider block is now called Gap. Each Gap starts a new card in the program, and nothing else does. With no Gaps, the whole agenda sits on one long card.</p>
  <p>Here's an example. Many programs have a Center Text block that says Ward Business. Lower in the program, Center Text shows as a small heading inside its card. Put a Gap just above it, and everything from Ward Business down moves to a card of its own, apart from the opening hymn and prayer.</p>
  <ol>
    <li>Open the <strong>Bulletin</strong> page in the editor.</li>
    <li>Drag a <strong>Gap</strong> from Program blocks into the phone canvas, just above the block where the new card should begin.</li>
    <li>Turn on <strong>Preview mode</strong> to check where the cards break.</li>
    <li>Click <strong>Save</strong>.</li>
  </ol>
  <Figure {...shots.gapComparison} />
  <p>If your program already has Dividers, each one is now a Gap, so the program splits into cards where they are. Move or delete them until the cards break where you want.</p>

  <h3>How a card lays itself out</h3>
  <p>A card that holds only names, such as a Leaders block or Split Text rows, shows them side by side in a grid. Any other card lists its parts in order down a line, each with its icon. So a Leaders block on its own card becomes a tidy grid of names, and a Leaders block at the start of a longer card shows as a small grid inside it.</p>

  <h2>Use the Leaders, Speaker and Prayer blocks</h2>
  <p>Three blocks help the agenda read well:</p>
  <ul>
    <li><strong>Leaders</strong> holds presiding, conducting, chorister and accompanist in one block. You can rename a label, for example Accompanist to Organist, and a row with no name doesn't show.</li>
    <li><strong>Speaker</strong> gives each talk the speaker icon.</li>
    <li><strong>Prayer</strong> gives the opening and closing prayers the prayer icon.</li>
  </ul>
  <p>Rows you made earlier with Split Text get the same icons when their label says Prayer, Invocation or Benediction, or Speaker, Talk or Testimony.</p>
  <Figure {...shots.editorBlocks} />

  <h2>Put your ward name on the image</h2>
  <p>The ward name and date can sit on the image, over a soft shadow along its bottom edge, or below it as before.</p>
  <ol>
    <li>On the Bulletin page, click the pencil button on the <strong>Image</strong> block.</li>
    <li>Turn on <strong>Show text on the image</strong> and type the text in <strong>Text on the image</strong>. Usually that's the ward name, but it can be any short title, such as "Christmas Program."</li>
    <li>Turn on <strong>Show the date on the image</strong>. It uses your Date block's date, or the program's Sunday if there is no Date block.</li>
    <li>If a Center Text block with the ward name or a Date block sits at the top too, delete it, so the name and date don't show twice.</li>
    <li>Click <strong>Save</strong>.</li>
  </ol>
  <Figure {...shots.imageSettings} variant="medium" />
  <p>To keep the name below the image, leave both switches off and put a Center Text block with the ward name and a Date block right under the image.</p>
  <Figure {...shots.agendaNameBelowImage} variant="phone" />

  <h2>Check it with Preview mode</h2>
  <p>Turn on <strong>Preview mode</strong> at the top of the Bulletin page to see your changes the way members will, before you save. The tabs work in the preview, and Settings there shows only the light and dark choice. The "What members see" previews on the Announcements and Contacts pages show the new design too.</p>
  <Figure {...shots.previewMode} />

  <p>New to putting the program together? Start with <a href="/how-to-make-a-sacrament-meeting-program">how to make a sacrament meeting program</a>, which covers the usual order of the meeting and what to include.</p>
</article>

<section aria-labelledby="redesign-faq-heading" class="mx-auto box-content max-w-3xl px-4 pb-16 md:px-8">
  <h2 id="redesign-faq-heading" class="mt-0 mb-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">Frequently asked questions</h2>
  <Faq items={programRedesignFaq} />
</section>

<CtaBand location="redesign_cta" />
