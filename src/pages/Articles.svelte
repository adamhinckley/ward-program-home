<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import ArticleCard from '../lib/ArticleCard.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Seo from '../lib/Seo.svelte';
  import { crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { articles } from '../content/articles.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  schema={[organization, website, webPage(meta, { aboutApp: false }), crumbsFor(meta)]}
/>

<PageHeader
  title="Guides"
  intro="Help with putting together your ward's program, and with getting the most out of Ward Program."
  crumb={meta.crumb}
/>

<section aria-label="All guides" class="px-4 py-12 md:px-8 md:py-16">
  <ul class="mx-auto m-0 grid max-w-3xl list-none grid-cols-1 gap-6 p-0">
    {#each articles as item (item.page.path)}
      <li><ArticleCard article={item} /></li>
    {/each}
  </ul>
</section>

<CtaBand location="articles_cta" />
