<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Figure from '../lib/Figure.svelte';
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
  intro="Pick a template to arrange your program in one step, or set it up yourself with Dividers, lines, and photos. Here's what each looks like."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<article class="article mx-auto box-content max-w-5xl px-4 py-12 md:px-8 md:py-16">
  <div class="mx-auto max-w-3xl">
    <h2>The templates</h2>
    <p>Each template is the same program arranged a different way. Tap one to see it full size.</p>
  </div>
  <div class="grid grid-cols-2 gap-x-3 sm:gap-x-6 lg:grid-cols-3">
    <Figure {...shots.simple} eager />
    <Figure {...shots.sections} eager />
    <Figure {...shots.fineLines} eager />
    <Figure {...shots.classic} />
    <Figure {...shots.elegant} />
    <Figure {...shots.coverPhoto} />
  </div>

  <div class="mx-auto max-w-3xl">
    <h2>Use a template</h2>
    <p>Open <strong>Templates</strong> above Program blocks. On a phone, it's in <strong>Arrange</strong>. Each choice shows your own program, so you can compare before you pick. A new ward sees <strong>Start from a template</strong> when it first opens the editor.</p>
    <Figure {...shots.newWard} />
    <p>Templates only move things around. Your names, hymns, and headings stay. Members see the change after you <strong>Save</strong>.</p>
    <Figure {...shots.templatesDialog} />

    <h2>Lines between the parts</h2>
    <p>A <strong>Divider</strong> block can be an empty gap or draw a line. An empty gap starts a new card. A line keeps the card going and sits between the parts, like a printed program. To pick one, click the pencil on a Divider.</p>
    <Figure {...shots.linePicker} variant="medium" />
    <p>Some wards add a picture of a flourish for this. A picture keeps its own colors, so a dark flourish disappears in dark mode. The lines are drawn to match the program's colors, in light and dark.</p>
  </div>
  <div class="mx-auto grid max-w-3xl grid-cols-2 gap-x-3 sm:gap-x-6">
    <Figure {...shots.elegantDark} />
    <Figure {...shots.coverPhotoDark} />
  </div>

  <div class="mx-auto max-w-3xl">
    <h2>Photos</h2>
    <p>A photo at the top can carry your ward name and date, like <strong>Cover photo</strong>. You can also add an Image block anywhere else, such as before the sacrament hymn. Or leave photos out.</p>
  </div>
  <div class="mx-auto grid max-w-3xl grid-cols-2 gap-x-3 sm:gap-x-6">
    <Figure {...shots.sacramentPhoto} />
    <Figure {...shots.noPhoto} />
  </div>

  <div class="mx-auto max-w-3xl">
    <h2>Make it your own</h2>
    <p>A template is a starting point. Afterward, drag Dividers to new places, change a line, or add a heading. Choosing another template later rearranges it again.</p>
  </div>
</article>

<CtaBand location="program_templates_cta" />
