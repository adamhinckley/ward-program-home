<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import ExampleProgramCard from '../lib/ExampleProgramCard.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { examplePrograms } from '../content/examplePrograms.js';
  import { LINKS, PRICE } from '../content/site.js';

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
  title="If your favorite YouTube channel had a ward"
  intro="We made a sacrament meeting program for {examplePrograms.length} Latter-day Saint channels. Open one to see what members see on their phones."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<section aria-label="Example programs" class="px-4 py-12 md:px-8 md:py-16">
  <div class="mx-auto max-w-6xl">
    <aside aria-label="About these programs" class="mx-auto mb-10 max-w-3xl rounded-xl border border-warm-line bg-warm px-5 py-4 text-base leading-relaxed text-ink-soft">
      <p class="m-0"><strong>Just for fun.</strong> These wards are made up, and the channels didn't make or endorse them. Each one was built in the same editor your ward gets. Want one for your ward? <a href={LINKS.signUp} data-cta="start_free_trial" data-cta-location="example_programs_intro" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">Try it free for {PRICE.trialDays} days</a>.</p>
    </aside>
    <ul class="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {#each examplePrograms as program, i (program.slug)}
        <li><ExampleProgramCard {program} eager={i < 3} /></li>
      {/each}
    </ul>
  </div>
</section>

<CtaBand location="example_programs_cta" heading="Make a program like this for your ward" />
