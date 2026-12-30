<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import { crumbsFor, organization, webApplication, webPage, website } from '../lib/schema.js';
  import { releases } from '../content/changelog.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();

  /** @param {string} date */
  const dateText = (date) =>
    new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  schema={[organization, website, webApplication, webPage(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="What's new in Ward Program"
  intro="The main changes to Ward Program, newest first. Work on it began in July 2024."
  crumb={meta.crumb}
  updated={meta.updated}
/>

<div class="article mx-auto box-content max-w-3xl px-4 py-12 md:px-8 md:py-16">
  {#each releases as release, i (release.date)}
    <section class={i ? 'mt-10 border-t border-line pt-10' : ''}>
      <p class="m-0! text-sm font-medium text-muted"><time datetime={release.date}>{dateText(release.date)}</time></p>
      <h2 class="mt-1! mb-3!">{release.title}</h2>
      <ul>
        {#each release.items as item (item)}
          <li>{item}</li>
        {/each}
      </ul>
      {#if release.link}
        <p><a href={release.link.href}>{release.link.label}</a></p>
      {/if}
    </section>
  {/each}
</div>

<RelatedLinks path={meta.path} />

<CtaBand location="whats_new_cta" heading="Try the latest in the editor" body="Open it and look around. You don't need an account." />
