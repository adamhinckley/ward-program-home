<script>
  import Mark from './Mark.svelte';
  import { comparisonRows } from '../content/comparison.js';

  /** @type {{ caption?: string, names?: string[] }} `names` limits the table to those tools. */
  let { caption = 'Comparison of sacrament meeting program tools', names } = $props();

  const rows = $derived(names ? comparisonRows.filter((row) => names.includes(row.name)) : comparisonRows);
  const head = 'px-3 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted lg:px-4';
  const td = 'px-3 py-4 align-top lg:px-4';
</script>

<!-- Mobile: Comparison cards -->
<div class="grid grid-cols-1 gap-4 md:hidden">
  {#each rows as row (row.name)}
    <article class={`rounded-xl border p-5 ${row.featured ? 'border-navy-strong/40 bg-accent shadow-sm ring-1 ring-navy-strong/15' : 'border-line bg-white'}`}>
      <div class="mb-4 flex items-center gap-2.5">
        <p class={`m-0 text-base ${row.featured ? 'font-bold text-ink' : 'font-medium text-ink'}`}>
          {#if row.link}
            <a href={row.link} rel="noopener nofollow" class="text-ink underline decoration-faint underline-offset-2 transition-colors hover:text-link">{row.name}</a>
          {:else}
            {row.name}
          {/if}
        </p>
        {#if row.featured}
          <span class="rounded-full bg-navy-strong px-2.5 py-0.5 text-xs font-semibold text-white">Ours</span>
        {/if}
      </div>
      <p class="m-0 mb-3 text-sm font-semibold text-ink">{row.cost}</p>
      <div class="mb-3 grid grid-cols-2 gap-3">
        <div class="flex items-center gap-2 text-sm"><Mark value={row.hasQr} yes="QR code built in" no="No QR code" unknown="QR not mentioned" showLabel /></div>
        <div class="flex items-center gap-2 text-sm"><Mark value={row.prints} yes="Prints on paper" no="Doesn't print" unknown="Print not mentioned" showLabel /></div>
      </div>
      <p class="m-0 mb-1 text-sm leading-relaxed text-muted"><span class="font-medium text-ink-soft">Who runs it:</span> {row.runBy}</p>
      <p class="m-0 text-sm leading-relaxed text-muted"><span class="font-medium text-ink-soft">Public ward search:</span> {row.wardSearch}{#if row.wardSearchWhy}. <a href={row.wardSearchWhy} class="text-link underline underline-offset-2">Here's why</a>{/if}</p>
      <p class="m-0 mt-1 text-sm leading-relaxed text-muted"><span class="font-medium text-ink-soft">Best for:</span> {row.bestFor}</p>
    </article>
  {/each}
</div>

<!-- Desktop: Clean table -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex (it scrolls sideways on tablets, so the keyboard needs to reach it) -->
<div class="hidden overflow-x-auto rounded-xl border border-line bg-white shadow-sm md:block" role="region" aria-label={caption} tabindex="0">
  <table class="w-full border-collapse text-left text-sm">
    <caption class="sr-only">{caption}</caption>
    <thead>
      <tr class="border-b border-line bg-page">
        <th scope="col" class="{head} text-left">Tool</th>
        <th scope="col" class="{head} text-left">Cost</th>
        <th scope="col" class="{head} text-left">Who runs it</th>
        <th scope="col" class="{head} text-center">QR code</th>
        <th scope="col" class="{head} text-center">Prints</th>
        <th scope="col" class="{head} text-left">Public ward search</th>
        <th scope="col" class="{head} text-left">Best for</th>
      </tr>
    </thead>
    <tbody>
      {#each rows as row, i (row.name)}
        <tr class={`${i < rows.length - 1 ? 'border-b border-line-soft' : ''} ${row.featured ? 'bg-accent/70' : 'bg-white hover:bg-panel'} transition-colors`}>
          <th scope="row" class="{td} min-w-36 font-normal">
            {#if row.featured}
              <span class="font-semibold text-ink">{row.name}</span>
              <span class="ml-1 rounded-full bg-navy-strong px-2 py-0.5 text-xs font-semibold text-white">Ours</span>
            {:else if row.link}
              <a href={row.link} rel="noopener nofollow" class="text-ink-soft underline decoration-faint underline-offset-2 transition-colors hover:text-link">{row.name}</a>
            {:else}
              <span class="text-ink-soft">{row.name}</span>
            {/if}
          </th>
          <td class="{td} {row.featured ? 'font-semibold text-ink' : 'text-ink-soft'}">{row.cost}</td>
          <td class="{td} text-ink-soft">{row.runBy}</td>
          <td class="{td} text-center"><Mark value={row.hasQr} yes="QR code built in" no="No QR code" unknown="Not mentioned" size={20} center /></td>
          <td class="{td} text-center"><Mark value={row.prints} yes="Prints paper programs" no="Doesn't print programs" unknown="Not mentioned" size={20} center /></td>
          <td class="{td} text-ink-soft">{row.wardSearch}{#if row.wardSearchWhy}. <a href={row.wardSearchWhy} class="text-link underline underline-offset-2">Here's why</a>{/if}</td>
          <td class="{td} text-muted">{row.bestFor}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
