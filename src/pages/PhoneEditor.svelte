<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Figure from '../lib/Figure.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { shots } from '../content/phoneEditor.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { aboutApp: false }), article(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="Edit your ward program on your phone"
  intro="The editor now has its own layout for phones. Most weeks only names and hymns change, so it puts those first."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<article class="article mx-auto box-content max-w-3xl px-4 py-12 md:px-8 md:py-16">
  <div class="grid gap-x-6 sm:grid-cols-2">
    <Figure {...shots.before} variant="phone" eager />
    <Figure {...shots.fillIn} variant="phone" eager />
  </div>

  <h2>Fill in names and hymns</h2>
  <p>The editor opens on <strong>Fill in</strong>: every name and hymn in one list, ready to type. The image and the headings fold away until you tap <strong>Change</strong>. If a speaker or prayer is blank, a note at the top takes you to it.</p>

  <h2>Move blocks with Arrange</h2>
  <p>Switch to <strong>Arrange</strong> to change the order. Drag a block by its handle, or tap the red button to remove it. <strong>Undo</strong> brings it back. <strong>Add block</strong> is at the end of the list.</p>
  <Figure {...shots.arrange} variant="phone" />

  <h2>Preview, then save</h2>
  <p>Tap <strong>Preview</strong> at the top to see the program as members will, unsaved changes included. When something isn't saved, a <strong>Save</strong> bar appears above the tabs.</p>
  <div class="grid gap-x-6 sm:grid-cols-2">
    <Figure {...shots.preview} variant="phone" />
    <Figure {...shots.saveBar} variant="phone" />
  </div>

  <h2>Everything else</h2>
  <p>Tabs at the bottom switch between Program, Announcements, and Contacts. Sharing, <a href="/printable-sacrament-meeting-program">printing</a>, Ward Admin, and dark mode are under <strong>More</strong>.</p>
  <p>On a computer or most tablets, the editor hasn't changed.</p>
</article>

<RelatedLinks path={meta.path} />

<CtaBand location="phone_editor_cta" heading="Try it on your phone" body="Open the editor on your phone and type in a few names. You don't need an account." />
