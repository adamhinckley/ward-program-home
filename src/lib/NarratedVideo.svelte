<script>
  import { videoFiles } from '../content/videos.js';

  /**
   * A video with sound that plays when someone presses play. Nothing but its picture loads before
   * then. playVideosOnClick() in enhance.js runs the button. Its captions are part of the picture.
   * @type {{ video: import('../content/videos.js').Video, ctaLocation: string }}
   */
  let { video, ctaLocation } = $props();

  const files = $derived(videoFiles(video));
  const length = $derived(`${Math.floor(video.seconds / 60)}:${String(video.seconds % 60).padStart(2, '0')}`);
</script>

<figure class="m-0">
  <div class="relative overflow-hidden rounded-2xl border border-line bg-navy shadow-xl">
    <!-- svelte-ignore a11y_media_has_caption (the captions are part of the picture) -->
    <video controls playsinline preload="none" poster={files.poster} width={video.width} height={video.height} aria-label={video.label} class="block aspect-video h-auto w-full">
      <source src={files.mp4} type="video/mp4" />
    </video>
    <button type="button" hidden data-play-video={ctaLocation} aria-label="Play the video: {video.name} ({length})" class="group absolute inset-0 h-full w-full cursor-pointer rounded-2xl focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-white">
      <span aria-hidden="true" class="absolute bottom-[9%] left-[4.5%] inline-flex items-center gap-2.5 rounded-full bg-brass px-4 py-2 text-sm font-semibold text-navy shadow-lg motion-safe:transition-transform motion-safe:group-hover:scale-105 sm:gap-3 sm:px-6 sm:py-3.5 sm:text-lg">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4 sm:h-6 sm:w-6"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.500 3.640A1 1 0 0 0 7 4.500z"/></svg>
        Play, {length}
      </span>
    </button>
  </div>
  {#if video.youtubeId}
    <figcaption class="mt-3 text-center text-sm text-muted">Also <a href="https://www.youtube.com/watch?v={video.youtubeId}">on YouTube</a>, if you'd like to share it.</figcaption>
  {/if}
</figure>
