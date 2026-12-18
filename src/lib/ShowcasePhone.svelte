<script>
  /**
   * A phone frame showing the top of a screenshot (no scrolling), for the home page hero.
   * `tabBar` pins the program's tab bar to the bottom of the screen.
   * @type {{ src: string, alt: string, width: number, height: number, tabBar?: string, dark?: boolean, class?: string, eager?: boolean }}
   */
  let { src, alt, width, height, tabBar, dark = false, class: className = '', eager = false } = $props();
</script>

<div class="rounded-[2.25rem] bg-navy p-2 shadow-2xl ring-1 ring-black/5 {className}">
  <div class="relative aspect-[9/19] overflow-hidden rounded-[1.75rem] {dark ? 'bg-[#0b1120]' : 'bg-page'}">
    <img
      {src}
      {alt}
      {width}
      {height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      class="block h-auto w-full"
    />
    {#if tabBar}
      <img src={tabBar} alt="" width="780" height="130" decoding="async" class="absolute inset-x-0 bottom-0 block h-auto w-full" />
    {/if}
  </div>
</div>
