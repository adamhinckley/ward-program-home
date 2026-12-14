<script>
  /**
   * A tall program screenshot in a phone frame, with its name above and the program's tab bar
   * pinned at the bottom. On larger screens the program scrolls inside the frame; on phones the
   * frame shows the top and links to the full image (a scroll box inside a page is awkward to
   * swipe past on a phone).
   * @type {{ src: string, alt: string, width: number, height: number, label: string, caption?: string, tabBar: string, theme?: 'light' | 'dark', eager?: boolean }}
   */
  let { src, alt, width, height, label, caption, tabBar, theme = 'light', eager = false } = $props();
</script>

<figure class="mx-auto my-6 w-full max-w-[280px]">
  <figcaption class="mb-3 text-center text-base font-semibold text-ink">{label}</figcaption>
  <div class="rounded-[2.25rem] bg-navy p-2 shadow-lg md:p-2.5">
    <div
      class="flex aspect-[9/17] flex-col overflow-hidden rounded-[1.75rem] {theme === 'dark' ? 'bg-[#0b1120]' : 'bg-page'}"
    >
      <div class="phone-screen min-h-0 flex-1 overflow-hidden md:overflow-y-auto">
        <a href={src} class="block">
          <img
            {src}
            {alt}
            {width}
            {height}
            loading={eager ? 'eager' : 'lazy'}
            fetchpriority={eager ? 'high' : undefined}
            decoding="async"
            class="block h-auto w-full"
          />
        </a>
      </div>
      <img
        src={tabBar}
        alt=""
        width="780"
        height="130"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        class="block h-auto w-full shrink-0"
      />
    </div>
  </div>
  {#if caption}
    <p class="mt-3 text-center text-sm leading-snug text-muted">{caption}</p>
  {/if}
</figure>

<style>
  .phone-screen {
    scrollbar-width: thin;
  }
</style>
