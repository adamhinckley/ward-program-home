<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Figure from '../lib/Figure.svelte';
  import PhoneShot from '../lib/PhoneShot.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { shots } from '../content/programTemplates.js';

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
  title="Ward program templates"
  intro="Pick a template to start your program. After that, everything is yours to change."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<article class="article mx-auto box-content max-w-5xl px-4 py-12 md:px-8 md:py-16">
  <div class="mx-auto max-w-3xl">
    <h2>The templates</h2>
    <p>The same program in six layouts. Each one is only a starting point. Tap a phone to see all of it.</p>
  </div>
  <div class="grid grid-cols-2 gap-x-4 sm:gap-x-8 lg:grid-cols-3">
    <PhoneShot {...shots.simple} eager priority />
    <PhoneShot {...shots.sections} eager />
    <PhoneShot {...shots.fineLines} eager />
    <PhoneShot {...shots.classic} />
    <PhoneShot {...shots.elegant} />
    <PhoneShot {...shots.coverPhoto} />
  </div>

  <div class="mx-auto max-w-3xl">
    <h2>Use a template</h2>
    <p>Open <strong>Templates</strong> above Program blocks (in <strong>Arrange</strong> on a phone). Each sketch shows how your blocks will sit.</p>
    <p>A template only changes the layout. Your names, hymns, and headings stay. Members see it after you <strong>Save</strong>.</p>
    <Figure {...shots.templatesDialog} variant="medium" />

    <h2>Change anything afterward</h2>
    <p>Nothing is locked in. Once you pick a template, you can:</p>
    <ul>
      <li>Move, add, or delete any block.</li>
      <li>Add, change, or remove lines and photos.</li>
      <li>Pick another template at any time.</li>
    </ul>

    <h2>Lines between the parts</h2>
    <p>Drag a <strong>Divider</strong> from Program blocks (on a phone, tap <strong>+</strong>). Click its pencil to pick a line or an empty gap. An empty gap starts a new card. A line keeps the card going.</p>
    <Figure {...shots.linePicker} variant="medium" />
    <p>Unlike a flourish image, these lines follow light and dark mode.</p>
    <PhoneShot {...shots.elegantDark} />

    <h2>Photos</h2>
    <p><strong>Cover photo</strong> puts your ward name and date on the top photo. Drag another <strong>Image</strong> block anywhere, like before the sacrament hymn, or delete the top one for no photo.</p>
    <PhoneShot {...shots.sacramentPhoto} />
  </div>
</article>

<CtaBand location="program_templates_cta" />
