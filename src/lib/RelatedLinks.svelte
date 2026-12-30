<script>
  import { relatedLinks } from '../content/related.js';

  /** Links to related pages, above the closing call to action. @type {{ path: string }} */
  let { path } = $props();
</script>

<section aria-labelledby="related-heading" class="article mx-auto box-content max-w-3xl px-4 pb-16 md:px-8">
  <h2 id="related-heading" class="mt-0!">Keep reading</h2>
  <ul>
    {#each relatedLinks(path) as [href, label] (href)}
      <li><a {href}>{label}</a></li>
    {/each}
  </ul>
</section>
