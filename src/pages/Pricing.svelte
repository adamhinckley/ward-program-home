<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Faq from '../lib/Faq.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import { crumbsFor, organization, webApplication, webPage, website } from '../lib/schema.js';
  import { pricingFaq } from '../content/faq.js';
  import { LINKS, PRICE } from '../content/site.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();

  const included = [
    'Every editor in your ward: clerks, executive secretary, bishopric',
    'Six templates you can change any week',
    'An editor for your phone and your computer',
    'Paper programs: print them, or download a PDF',
    'One QR code and link that never change',
    'Tabs for announcements and ward contacts',
    'Free for members, with no app or login',
    'No ads'
  ];

</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  schema={[organization, website, webApplication, webPage(meta, { faq: pricingFaq }), crumbsFor(meta)]}
/>

<PageHeader
  title={`${PRICE.display} a ${PRICE.period} for the whole ward`}
  intro={`Free for ${PRICE.trialDays} days, no credit card. After that, one subscription covers every editor in the ward, and members never pay.`}
  crumb={meta.crumb}
  updated={meta.updated}
/>

<section class="px-4 py-14 md:px-8 md:py-20">
  <div class="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
    <div class="rounded-2xl border border-navy-strong/40 bg-white p-8 shadow-sm ring-1 ring-navy-strong/15">
      <h2 class="m-0 text-xl font-semibold text-ink">Ward subscription</h2>
      <p class="mt-4 mb-1 flex items-baseline gap-2">
        <span class="text-5xl font-bold tracking-tight text-ink">{PRICE.display}</span>
        <span class="text-lg text-muted">per {PRICE.period}</span>
      </p>
      <p class="m-0 text-sm text-muted">Per ward, not per person. The subscription keeps your program online.</p>
      <ul class="mt-6 mb-8 space-y-3 p-0">
        {#each included as item (item)}
          <li class="flex list-none items-start gap-3 text-ink-soft">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 shrink-0 text-brass-ink"><path d="M20 6 9 17l-5-5"/></svg>
            {item}
          </li>
        {/each}
      </ul>
      <a href={LINKS.signUp} data-cta="start_free_trial" data-cta-location="pricing_card" class="inline-flex w-full items-center justify-center rounded-lg border-2 border-navy-strong bg-navy-strong px-8 py-3.5 text-base font-medium tracking-wide text-white no-underline shadow-sm transition-all hover:border-navy hover:bg-navy">Start free for {PRICE.trialDays} days</a>
    </div>
    <div class="article">
      <h2 class="mt-0!">Where the {PRICE.display} goes</h2>
      <p>Keeping programs online costs money every month, for servers, storage, and email. So does looking after Ward Program and building what's next. In the last few weeks that was new templates, the phone editor, and printing. See <a href="/whats-new">what's new</a>.</p>
      <p>Charging a little is how we can keep doing it. In a month with four Sundays, it's about 75 cents a Sunday for the whole ward. There are no ads, and we don't sell your data.</p>
      <p>There are free tools too. <a href="/ward-bulletin-alternatives">See how they compare</a>.</p>
    </div>
  </div>
</section>

<section class="bg-page px-4 py-14 md:px-8 md:py-20">
  <div class="mx-auto max-w-3xl">
    <h2 class="mb-8 text-center text-3xl font-bold tracking-tight text-ink">Pricing questions</h2>
    <Faq items={pricingFaq} />
  </div>
</section>

<div class="pt-14 md:pt-20">
  <RelatedLinks path={meta.path} />
</div>

<CtaBand location="pricing_cta" heading="Use it for four Sundays, free" body="If it isn't right for your ward, there's nothing to cancel." lead="trial" />
