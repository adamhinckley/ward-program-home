<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Figure from '../lib/Figure.svelte';
  import PhoneShot from '../lib/PhoneShot.svelte';
  import Faq from '../lib/Faq.svelte';
  import OutlineButton from '../lib/OutlineButton.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { shots, templatesFaq } from '../content/programTemplates.js';
  import { LINKS, PRICE } from '../content/site.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { faq: templatesFaq, aboutApp: false }), article(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="Sacrament meeting program templates"
  intro="Six templates, built into the Ward Program editor. Pick one and type your names and hymns over the sample. Change your mind any week, and your names, hymns, and headings come with you."
  crumb={meta.crumb}
  updated={meta.updated}
/>

{#snippet tryIt(/** @type {string} */ location)}
  <div class="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
    <OutlineButton href={LINKS.editorDemo} text="Try all six in the demo" variant="primary" size="lg" cta="try_editor_demo" ctaLocation={location} />
    <OutlineButton href={LINKS.signUp} text="Start free for {PRICE.trialDays} days" variant="outline" size="lg" cta="start_free_trial" ctaLocation={location} />
  </div>
  <p class="mt-4! mb-0! text-center text-sm! text-muted">The demo needs no account. The trial is free for {PRICE.trialDays} days with no credit card, then {PRICE.display} a {PRICE.period} for the whole ward.</p>
{/snippet}

<article class="article mx-auto box-content max-w-5xl px-4 py-12 md:px-8 md:py-16">
  <div class="mx-auto max-w-3xl">
    <h2 class="mt-0!">All six, with the same program</h2>
    <p>Tap a phone to see the whole thing.</p>
  </div>
  <div class="grid grid-cols-2 gap-x-4 sm:gap-x-8 lg:grid-cols-3">
    <PhoneShot {...shots.simple} eager priority />
    <PhoneShot {...shots.sections} eager />
    <PhoneShot {...shots.fineLines} eager />
    <PhoneShot {...shots.classic} />
    <PhoneShot {...shots.elegant} />
    <PhoneShot {...shots.coverPhoto} />
  </div>
  <div class="mx-auto mt-6 max-w-3xl">
    {@render tryIt('program_templates_gallery')}
  </div>

  <div class="mx-auto max-w-3xl">
    <h2>How the templates work</h2>
    <ol>
      <li><strong>Pick a template.</strong> A new ward starts with a sample program and a <strong>Choose a template</strong> button. Later, open <strong>Templates</strong> above Program blocks (on a phone, it's under <strong>Arrange</strong>).</li>
      <li><strong>Type over the sample.</strong> Put in this week's names and hymns.</li>
      <li><strong>Make it yours.</strong> Move, add, rename, or delete any block, and add your own photo.</li>
      <li><strong>Save.</strong> Members scan <a href="/ward-bulletin-qr-code">one QR code</a> to open it, and you can <a href="/printable-sacrament-meeting-program">print the same program</a> for anyone who wants paper.</li>
    </ol>
    <Figure {...shots.templatesDialog} variant="medium" />

    <h2>Switch without starting over</h2>
    <p>The template picker shows a small sketch of your own program in each one, so you can compare them before you choose. A template changes only the look. Your names, hymns, and headings stay, and members see nothing new until you press <strong>Save</strong>.</p>

    <h2>Lines between the parts</h2>
    <p>Want a line between the sacrament and the talks? Add a <strong>Divider</strong> from Program blocks (on a phone, tap <strong>+</strong>), then open it and pick a line, from a soft line to a gold flourish. Pick an empty gap instead, and the next part starts a new card.</p>
    <Figure {...shots.linePicker} variant="medium" />
    <PhoneShot {...shots.elegantDark} />

    <h2>Photos</h2>
    <p><strong>Cover photo</strong> puts your ward name and date on the top photo. Add another <strong>Image</strong> block anywhere, like before the sacrament hymn, or delete the top one for no photo at all.</p>
    <PhoneShot {...shots.sacramentPhoto} />

    <h2>Common questions</h2>
    <Faq items={templatesFaq} />
  </div>
</article>

<RelatedLinks path={meta.path} />

<CtaBand location="program_templates_cta" heading="Pick a template for this Sunday" body="See all six in the demo, no account needed. When you find the one, make it your ward's." demoText="Try all six in the demo" />
