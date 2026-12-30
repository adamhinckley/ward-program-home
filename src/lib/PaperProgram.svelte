<script>
  import { paper as beehive } from '../content/printableProgram.js';

  /**
   * The folded paper program: its front, and the sheet lying open. Each links to the full-size
   * image, because the open sheet's text is too small to read on a phone.
   * @type {{ eager?: boolean, paper?: Pick<typeof beehive, 'front' | 'inside'> }}
   */
  let { eager = false, paper = beehive } = $props();
</script>

<div class="grid items-end gap-6 sm:grid-cols-[minmax(0,31fr)_minmax(0,69fr)] sm:gap-8">
  <figure class="m-0 mx-auto w-[56%] sm:w-full">
    <a href={paper.front.src} class="paper block">
      <img {...paper.front} loading={eager ? 'eager' : 'lazy'} decoding="async" class="block h-auto w-full" />
      <span class="sr-only">(opens the full image)</span>
    </a>
    <figcaption class="mt-3 text-center text-sm font-semibold text-muted">Folded</figcaption>
  </figure>
  <figure class="m-0">
    <a href={paper.inside.src} class="paper paper--open relative block">
      <img {...paper.inside} loading={eager ? 'eager' : 'lazy'} decoding="async" class="block h-auto w-full" />
      <span class="sr-only">(opens the full image)</span>
    </a>
    <figcaption class="mt-3 text-center text-sm font-semibold text-muted">Open</figcaption>
  </figure>
</div>
