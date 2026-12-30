<script>
  /**
   * A screenshot with a caption, for long-form pages. `phone` screenshots are shown at phone
   * size and centered, `medium` ones a little wider, and `wide` ones fill the column. Medium
   * and wide screenshots link to the full-size image, so they can be read on a phone.
   * `closeUp` is a crop of the same screen that phones show instead, when the whole one is too
   * small to read there. Tapping it still opens the whole screenshot.
   * @type {{ src: string, alt: string, width: number, height: number, caption: string, variant?: 'phone' | 'medium' | 'wide', eager?: boolean, closeUp?: { src: string, width: number, height: number } }}
   */
  let { src, alt, width, height, caption, variant = 'wide', eager = false, closeUp } = $props();

  const maxWidth = { phone: 'max-w-[320px]', medium: 'max-w-[420px]', wide: 'max-w-full' };
</script>

{#snippet image()}
  <img
    {src}
    {alt}
    {width}
    {height}
    loading={eager ? 'eager' : 'lazy'}
    fetchpriority={eager ? 'high' : undefined}
    decoding="async"
    class="block h-auto w-full border border-line shadow-sm {variant === 'phone' ? 'rounded-3xl' : 'rounded-xl'}"
  />
{/snippet}

<figure class="mx-auto my-8 w-full {maxWidth[variant]}">
  {#if variant === 'phone'}
    {@render image()}
  {:else}
    <a href={src} class="block rounded-xl">{#if closeUp}<picture><source media="(max-width: 639px)" srcset={closeUp.src} width={closeUp.width} height={closeUp.height} />{@render image()}</picture>{:else}{@render image()}{/if}<span class="sr-only">(opens the full image)</span></a>
  {/if}
  <figcaption class="mt-3 text-center text-sm leading-snug text-muted">{caption}</figcaption>
</figure>
