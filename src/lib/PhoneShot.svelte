<script>
  /**
   * A tall program screenshot in a phone frame, with its name above and the program's tab bar
   * pinned at the bottom. On larger screens the program scrolls inside the frame; on phones the
   * frame shows one screenful and links to the full image (a scroll box inside a page is awkward
   * to swipe past on a phone). `start` opens the frame that far down the program (0 to 1), for a
   * shot whose point isn't at the top. `priority` loads the image first (one per page).
   * @type {{ src: string, alt: string, width: number, height: number, label: string, caption?: string, tabBar: string, theme?: 'light' | 'dark', start?: number, eager?: boolean, priority?: boolean }}
   */
  let {
    src,
    alt,
    width,
    height,
    label,
    caption,
    tabBar,
    theme = 'light',
    start = 0,
    eager = false,
    priority = false
  } = $props();
</script>

<figure class="mx-auto my-6 w-full max-w-[280px]">
  <figcaption class="mb-3 text-center text-base font-semibold text-ink">{label}</figcaption>
  <!-- The link's focus ring would be clipped inside the screen, so the frame shows it. -->
  <div
    class="rounded-[1.5rem] bg-navy p-1.5 shadow-lg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy-strong sm:rounded-[2.25rem] sm:p-2 md:p-2.5"
  >
    <!-- The tab bar sits inside the scroller, stuck to its bottom. The scrollbar is hidden, as on a
         real phone: an always-on one sticks out past the frame's rounded corners. enhance() scrolls a screen with data-start
         to that point (pages ship no Svelte). -->
    <div
      class="phone-screen aspect-[9/17] overflow-hidden rounded-[1.125rem] sm:rounded-[1.75rem] md:overflow-y-auto {theme ===
      'dark'
        ? 'bg-[#0b1120]'
        : 'bg-page'}"
      data-start={start || undefined}
    >
      <a href={src} class="block focus-visible:outline-none">
        <img
          {src}
          {alt}
          {width}
          {height}
          loading={eager ? 'eager' : 'lazy'}
          fetchpriority={priority ? 'high' : undefined}
          decoding="async"
          class="block h-auto w-full"
        />
        <span class="sr-only">(opens the full screenshot)</span>
      </a>
      <img
        src={tabBar}
        alt=""
        width="780"
        height="130"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        class="sticky bottom-0 block h-auto w-full"
      />
    </div>
  </div>
  {#if caption}
    <p class="mt-3 mb-0 text-center text-sm leading-snug text-muted">{caption}</p>
  {/if}
</figure>

<style>
  .phone-screen {
    scrollbar-width: none;
  }

  .phone-screen::-webkit-scrollbar {
    display: none;
  }
</style>
