<script>
  import { programShot, programUrl } from '../content/examplePrograms.js';

  /**
   * One example program: a phone screenshot rising out of a tinted panel, the ward and stake,
   * a link to the channel that inspired it, and a button that opens the program in the app.
   * @type {{ program: import('../content/examplePrograms.js').ExampleProgram, eager?: boolean }}
   */
  let { program, eager = false } = $props();

  const shot = $derived(programShot(program));
  const href = $derived(programUrl(program));
</script>

<article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all duration-200 hover:border-brass hover:shadow-md">
  <!-- The screenshot repeats the Open button's link, so it is hidden from screen readers and the tab order. -->
  <a {href} tabindex="-1" aria-hidden="true" data-cta="open_example_program" data-cta-location={program.slug} class="block overflow-hidden bg-accent px-8 pt-7">
    <img
      src={shot.src}
      alt=""
      width={shot.width}
      height={shot.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      class="mx-auto block h-auto w-full max-w-[240px] rounded-t-[1.75rem] border-x-4 border-t-4 border-navy shadow-md transition-transform duration-300 translate-y-1 group-hover:translate-y-0"
    />
  </a>
  <div class="flex flex-1 flex-col border-t border-line px-5 pt-5 pb-6">
    <h2 class="m-0 text-lg font-semibold leading-snug tracking-tight text-ink">{program.ward}</h2>
    <p class="m-0 mt-1 text-sm text-muted">{program.stake}</p>
    <p class="m-0 mt-3 text-sm text-muted">
      Inspired by
      <a
        href={program.channelUrl}
        rel="noopener"
        data-cta="youtube_channel"
        data-cta-location={program.slug}
        class="font-medium text-link underline decoration-faint underline-offset-2 hover:text-navy-strong"
      ><svg aria-hidden="true" viewBox="0 0 24 24" class="mr-1 inline-block h-4 w-4 -translate-y-px fill-[#ff0033] align-middle"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z" /><path fill="#fff" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>{program.channel}{' '}<span class="sr-only">on YouTube</span></a>
    </p>
    <div class="mt-auto pt-5">
      <a
        {href}
        data-cta="open_example_program"
        data-cta-location={program.slug}
        aria-label="Open the program: {program.ward}"
        class="flex w-full items-center justify-center gap-1.5 rounded-lg border-2 border-navy-strong bg-navy-strong px-4 py-2.5 text-sm font-medium text-white no-underline shadow-sm transition-all duration-200 hover:border-navy hover:bg-navy"
      >Open the program <span aria-hidden="true">→</span></a>
    </div>
  </div>
</article>
