<script>
  /**
   * A phone frame playing a muted, looping screen recording (390×844 screen).
   * @type {{ name: string, label: string, class?: string, eager?: boolean }}
   */
  let { name, label, class: className = '', eager = false } = $props();
</script>

<div class="rounded-[2.25rem] bg-navy p-2 shadow-2xl ring-1 ring-black/5 {className}">
  <div class="relative aspect-[390/844] overflow-hidden rounded-[1.75rem] bg-page">
    <video
      class="block h-full w-full object-cover"
      autoplay
      muted
      loop
      playsinline
      preload={eager ? 'auto' : 'metadata'}
      width="600"
      height="1298"
      poster="/prototype/videos/{name}-poster.webp"
      aria-label={label}
    >
      <source src="/prototype/videos/{name}.webm" type="video/webm" />
      <source src="/prototype/videos/{name}.mp4" type="video/mp4" />
    </video>
  </div>
</div>
