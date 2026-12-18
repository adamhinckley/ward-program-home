<script>
  /**
   * A screenshot with a caption, for long-form pages. `phone` screenshots are shown at phone
   * size and centered, `medium` ones a little wider, and `wide` ones fill the column. Medium
   * and wide screenshots link to the full-size image, so they can be read on a phone.
   * @type {{ src: string, alt: string, width: number, height: number, caption: string, variant?: 'phone' | 'medium' | 'wide', eager?: boolean }}
   */
  let { src, alt, width, height, caption, variant = 'wide', eager = false } = $props();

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
    <a href={src} class="block rounded-xl">{@render image()}</a>
  {/if}
  <figcaption class="mt-3 text-center text-sm leading-snug text-muted">{caption}</figcaption>
</figure>
