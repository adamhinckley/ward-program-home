<script>
  /**
   * One article in a list: date, linked title, and summary. The whole card is clickable
   * through the title link.
   * @type {{ article: import('../content/articles.js').ArticleItem, headingLevel?: 'h2' | 'h3' }}
   */
  let { article, headingLevel = 'h2' } = $props();

  const date = $derived(article.page.published ?? article.page.updated);
  const dateText = $derived(
    new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
  );
</script>

<div class="relative flex h-full flex-col rounded-xl border border-line bg-white px-6 py-6 text-left shadow-sm transition-all duration-200 hover:border-brass hover:shadow-md">
  <p class="m-0 mb-2 text-sm text-muted"><time datetime={date}>{dateText}</time></p>
  <svelte:element this={headingLevel} class="m-0 mb-2 text-lg font-semibold leading-snug tracking-tight text-ink md:text-xl">
    <a href={article.page.path} class="text-ink no-underline after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:text-link focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-link">{article.title}</a>
  </svelte:element>
  <p class="m-0 text-sm leading-relaxed text-muted md:text-base">{article.summary}</p>
  <p aria-hidden="true" class="m-0 mt-auto pt-4 text-sm font-medium text-link">Read article →</p>
</div>
