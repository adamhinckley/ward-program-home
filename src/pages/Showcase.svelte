<script>
  // Prototype: three ways to show the editor and the member program at the top of the home page.
  // Not for production. Each option is a whole hero, with the copy proposed in the SEO audit (section K).
  import OutlineButton from '../lib/OutlineButton.svelte';
  import ShowcasePhone from '../lib/ShowcasePhone.svelte';
  import { LINKS, PRICE } from '../content/site.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();

  const h1 = 'Sacrament meeting programs that are easy to make and beautiful on every phone';
  const intro =
    "Fill in names and hymns, pick a template, and press Save. Members scan a QR code and get a program made for their phone. Nothing to download.";

  const program = {
    src: '/images/tour/program-agenda.webp',
    width: 780,
    height: 1688,
    alt: 'The program members see: a picture of the Savior, Maple Grove Ward, December 20, 2026, the leaders, the opening hymn and prayer, and tabs for Agenda, Announcements, Contacts, and Settings.'
  };
  const editor = {
    src: '/images/tour/bulletin.webp',
    width: 1600,
    height: 1000,
    alt: 'The editor: program blocks on the left and the program in a phone on the right, each block with Drag and a pencil.'
  };
  const phoneEditor = {
    src: '/images/tour/fill-in.webp',
    width: 720,
    height: 1560,
    alt: 'The editor on a phone, Fill in tab: boxes for the ward name, date, and each leader with their name.'
  };

  const looks = [
    { id: 'simple', label: 'Simple', height: 2168 },
    { id: 'sections', label: 'Sections', height: 2352 },
    { id: 'fine-lines', label: 'Fine lines', height: 2488 },
    { id: 'classic', label: 'Classic', height: 2384 },
    { id: 'elegant', label: 'Elegant', height: 2468 },
    { id: 'elegant-dark', label: 'Elegant (dark mode)', height: 2468, dark: true },
    { id: 'cover-photo', label: 'Cover photo', height: 2490 }
  ];
</script>

<svelte:head>
  <title>{meta.title}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

{#snippet label(letter, name, note)}
  <div class="border-y border-warm-line bg-warm px-4 py-3 text-center text-sm text-ink">
    <strong>Option {letter}: {name}.</strong> {note}
  </div>
{/snippet}

{#snippet ctas(location)}
  <div class="flex flex-col items-center gap-3 sm:flex-row sm:gap-4 {location === 'center' ? 'sm:justify-center' : 'lg:justify-start'}">
    <OutlineButton href={LINKS.signUp} text="Start Free Trial" variant="primary" size="lg" />
    <OutlineButton href={LINKS.editorDemo} text="Try the Editor Demo" variant="outline" size="lg" />
  </div>
  <p class="mt-4 text-sm font-medium text-link">{PRICE.trialDays}-day free trial, no card. The demo needs no account.</p>
{/snippet}

<!-- ───────────── Option A: editor and phone together ───────────── -->
<section data-option="a">
  {@render label('A', 'Editor and phone together', 'The editor in a browser window with the member program on a phone in front of it: what you use and what members get, in one picture.')}
  <div class="px-4 pb-16 pt-12 md:px-8 lg:pb-24 lg:pt-20">
    <div class="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div class="text-center lg:text-left">
        <p class="mb-4 text-sm font-semibold uppercase tracking-wider text-brass-ink">Ready in minutes. Made for phones.</p>
        <h1 class="mb-6 text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">{h1}</h1>
        <p class="mb-8 text-lg leading-relaxed text-muted">{intro}</p>
        {@render ctas('left')}
      </div>
      <div class="relative pb-10 pr-6 sm:pr-16 lg:pb-16">
        <div class="overflow-hidden rounded-xl border border-line bg-white shadow-xl">
          <div class="flex items-center gap-1.5 border-b border-line bg-panel px-3 py-2" aria-hidden="true">
            <span class="h-2.5 w-2.5 rounded-full bg-[#f87171]"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-[#fbbf24]"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-[#34d399]"></span>
            <span class="ml-3 rounded bg-white px-2 py-0.5 text-[11px] text-faint">app.wardprogram.com</span>
          </div>
          <img src={editor.src} alt={editor.alt} width={editor.width} height={editor.height} class="block h-auto w-full" />
        </div>
        <ShowcasePhone {...program} class="absolute -bottom-2 right-0 w-[34%] max-w-[230px]" eager />
        <p class="absolute -left-2 top-1/2 hidden rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white shadow md:block">You edit here</p>
        <p class="absolute bottom-[38%] right-[30%] hidden rounded-full bg-brass px-3 py-1 text-xs font-semibold text-navy shadow md:block">Members see this</p>
      </div>
    </div>
  </div>
</section>

<!-- ───────────── Option B: pick a look ───────────── -->
<section data-option="b" class="bg-page">
  {@render label('B', 'Pick a look', 'One phone in the middle, and the template names under it. Click a name and the program changes, with no JavaScript. Sells "beautiful".')}
  <div class="px-4 pb-16 pt-12 md:px-8 lg:pb-24 lg:pt-20">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-12 max-w-3xl text-center">
        <h1 class="mb-6 text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">{h1}</h1>
        <p class="mb-8 text-lg leading-relaxed text-muted">{intro}</p>
        {@render ctas('center')}
      </div>
      <div class="looks grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
        <div class="order-2 text-center lg:order-1 lg:text-right">
          <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brass-ink">Same names and hymns</p>
          <p class="text-2xl font-bold text-ink">Six templates, in light or dark. Pick one, change it any week.</p>
          <p class="mt-3 text-muted">Cards, lines between the parts, your ward's photo, and light or dark mode.</p>
        </div>
        <div class="order-1 mx-auto w-[260px] lg:order-2">
          {#each looks as look, i (look.id)}
            <div class="look" data-look={look.id}>
              <ShowcasePhone
                src="/images/program-templates/{look.id}.webp"
                alt="The program with the {look.label} template."
                width={780}
                height={look.height}
                tabBar={look.dark ? '/images/program-templates/tab-bar-dark.webp' : '/images/program-templates/tab-bar-light.webp'}
                dark={look.dark}
                eager={i === 0}
              />
            </div>
          {/each}
        </div>
        <fieldset class="order-3 m-0 border-0 p-0">
          <legend class="sr-only">Choose a template</legend>
          <div class="flex flex-wrap justify-center gap-2 lg:flex-col lg:items-start">
            {#each looks as look, i (look.id)}
              <label class="cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm transition has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy-strong">
                <input type="radio" name="look" value={look.id} class="sr-only" checked={i === 0} />
                {look.label}
              </label>
            {/each}
          </div>
        </fieldset>
      </div>
    </div>
  </div>
</section>

<!-- ───────────── Option C: from your phone to theirs ───────────── -->
<section data-option="c">
  {@render label('C', 'From your phone to theirs', 'Two phones: the editor on yours, the program on theirs, with Save between them. Then three steps with real screens. Sells "easy".')}
  <div class="px-4 pb-16 pt-12 md:px-8 lg:pb-24 lg:pt-20">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto mb-12 max-w-3xl text-center">
        <h1 class="mb-6 text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">{h1}</h1>
        <p class="mb-8 text-lg leading-relaxed text-muted">{intro}</p>
        {@render ctas('center')}
      </div>
      <div class="mx-auto grid max-w-3xl grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-8">
        <figure class="m-0">
          <ShowcasePhone {...phoneEditor} eager />
          <figcaption class="mt-4 text-center text-sm font-semibold text-ink sm:text-base">You fill it in</figcaption>
        </figure>
        <div class="flex flex-col items-center gap-2 text-navy-strong" aria-hidden="true">
          <span class="rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white sm:text-sm">Save</span>
          <svg width="40" height="24" viewBox="0 0 40 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h34M28 4l8 8-8 8" /></svg>
        </div>
        <figure class="m-0">
          <ShowcasePhone {...program} eager />
          <figcaption class="mt-4 text-center text-sm font-semibold text-ink sm:text-base">Members scan and read</figcaption>
        </figure>
      </div>
      <ol class="mx-auto mt-16 grid max-w-5xl list-none gap-8 p-0 md:grid-cols-3">
        {#each [
          { n: 1, title: 'Fill in names and hymns', src: '/images/tour/bulletin.webp', alt: 'The editor with program blocks and the phone.' },
          { n: 2, title: 'Pick a template', src: '/images/tour/templates.webp', alt: 'The Templates dialog with six layouts.' },
          { n: 3, title: 'Print one QR code for the chapel', src: '/images/tour/share.webp', alt: 'The Share dialog with the link and QR code.' }
        ] as step (step.n)}
          <li>
            <img src={step.src} alt={step.alt} width="1600" height="1000" loading="lazy" class="mb-4 block h-auto w-full rounded-lg border border-line shadow-md" />
            <p class="m-0 flex items-center gap-3 font-semibold text-ink">
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm text-white">{step.n}</span>
              {step.title}
            </p>
          </li>
        {/each}
      </ol>
    </div>
  </div>
</section>

<style>
  .look {
    display: none;
  }
  .looks:has(input[value='simple']:checked) .look[data-look='simple'],
  .looks:has(input[value='sections']:checked) .look[data-look='sections'],
  .looks:has(input[value='fine-lines']:checked) .look[data-look='fine-lines'],
  .looks:has(input[value='classic']:checked) .look[data-look='classic'],
  .looks:has(input[value='elegant']:checked) .look[data-look='elegant'],
  .looks:has(input[value='elegant-dark']:checked) .look[data-look='elegant-dark'],
  .looks:has(input[value='cover-photo']:checked) .look[data-look='cover-photo'] {
    display: block;
  }
</style>
