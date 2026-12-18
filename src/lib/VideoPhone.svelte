<script>
  import { videoFiles } from '../content/videos.js';

  /**
   * A phone frame playing a muted, looping screen recording (390×844 screen).
   * @type {{ video: import('../content/videos.js').Video, class?: string, eager?: boolean }}
   */
  let { video, class: className = '', eager = false } = $props();
  const files = $derived(videoFiles(video));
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
      width={video.width}
      height={video.height}
      poster={files.poster}
      aria-label={video.label}
    >
      <source src={files.webm} type="video/webm" />
      <source src={files.mp4} type="video/mp4" />
    </video>
  </div>
</div>
