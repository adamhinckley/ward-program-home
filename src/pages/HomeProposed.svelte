<script>
  import OutlineButton from '../lib/OutlineButton.svelte';
  import ArticleCard from '../lib/ArticleCard.svelte';
  import ComparisonTable from '../lib/ComparisonTable.svelte';
  import Faq from '../lib/Faq.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Seo from '../lib/Seo.svelte';
  import { organization, webApplication, webPage, website } from '../lib/schema.js';
  import { homeFaq } from '../content/faq.js';
  import { articles } from '../content/articles.js';
  import { HOME_ROWS } from '../content/comparison.js';
  import { LINKS, PRICE } from '../content/site.js';
  import ShowcasePhone from '../lib/ShowcasePhone.svelte';
  import VideoPhone from '../lib/VideoPhone.svelte';
  import PaperProgram from '../lib/PaperProgram.svelte';
  import { editorDesktopVideo, editorPhoneVideo, programPhoneVideo, specialSundayVideo, videoFiles } from '../content/videos.js';
  import { shots } from '../content/tour.js';

  /** @type {{ meta: import('./meta.js').PageMeta, video?: boolean }} */
  let { meta, video = false } = $props();


  const h1 = "A beautiful ward bulletin that's easy to make";

  const program = {
    src: '/images/tour/program-agenda.webp',
    width: 780,
    height: 1688,
    alt: 'The program members see: a picture of the Savior, Maple Grove Ward, December 20, 2026, the leaders, the opening hymn and prayer, and tabs for Agenda, Announcements, Contacts, and Settings.'
  };


  const specialSundays = [
    'Rename any label: "Narration · Luke 2:1–7" instead of "Speaker".',
    'Add headings like "Christmas Program" between the parts.',
    'Show who performs each musical number, and when the congregation joins in.',
    'Leave out the talks, or anything else that isn\'t happening that week.'
  ];

  const looks = [
    { id: 'simple', label: 'Simple', height: 2168 },
    { id: 'sections', label: 'Sections', height: 2352 },
    { id: 'fine-lines', label: 'Fine lines', height: 2488 },
    { id: 'classic', label: 'Classic', height: 2384 },
    { id: 'elegant', label: 'Elegant', height: 2468 },
    { id: 'cover-photo', label: 'Cover photo', height: 2490 }
  ];

  const steps = [
    { n: 1, title: 'Type the names and hymns', body: 'Your ward starts with a sample program. Type over it, on a computer or your phone.', shot: shots.bulletin, closeUp: { src: '/images/tour/fill-in.webp', width: 720, height: 1560, alt: 'The editor on a phone: Fill in, with boxes for the image, ward name, date, and each leader and name.', fit: 'top' } },
    { n: 2, title: 'Pick a template', body: 'Choose a look, then change anything. Your names and hymns stay when you switch.', shot: shots.templates, closeUp: { src: '/images/program-templates/templates-dialog.webp', width: 1536, height: 1688, alt: 'The Templates dialog: Simple, Sections, Fine lines, Classic, Elegant, and Cover photo, each with a sketch and one line about it.', fit: 'whole' } },
    { n: 3, title: 'Share it', body: "Put your QR code by the chapel doors. You print it once, and every Sunday it opens that week's program. Print paper copies for anyone who wants one.", shot: shots.share, closeUp: { src: shots.share.src, width: 1600, height: 1000, alt: shots.share.alt, fit: 'share' } }
  ];
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  schema={[organization, website, webApplication, webPage(meta, { faq: homeFaq })]}
/>


{#if video}
<!-- ── Hero (video): text on top, then the editor and the program side by side ── -->
<section class="px-4 pb-16 pt-12 md:px-8 md:pt-16 lg:pb-24 lg:pt-20">
  <div class="mx-auto max-w-3xl text-center">
    <p class="mb-4 text-sm font-semibold uppercase tracking-wider text-brass-ink">For whoever makes the program each week</p>
    <h1 class="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">{h1}</h1>
    <p class="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted">Type this Sunday's names and hymns once. Members scan a QR code in the chapel and the sacrament meeting program opens on their phones, with no app and no login. Anyone who wants paper gets the same program, printed and folded.</p>
    <div class="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
      <OutlineButton href={LINKS.signUp} text="Start free for {PRICE.trialDays} days" variant="primary" size="lg" cta="start_free_trial" ctaLocation="hero" />
      <OutlineButton href={LINKS.editorDemo} text="Try the editor" variant="outline" size="lg" cta="try_editor_demo" ctaLocation="hero" />
    </div>
    {@render terms()}
  </div>
  <!-- Phones get only the member program: the editor is unreadable that small. -->
  <figure class="mx-auto mt-12 w-[240px] md:hidden">
    <VideoPhone video={programPhoneVideo} />
    <figcaption class="mt-4 text-center text-sm font-semibold text-muted">What members see</figcaption>
  </figure>
  <div class="mx-auto mt-14 hidden max-w-6xl items-end justify-center gap-8 md:flex lg:gap-12">
    <figure class="m-0 min-w-0 max-w-[820px] flex-1">
      <a href={LINKS.editorDemo} data-cta="try_editor_demo" data-cta-location="hero_image" class="block overflow-hidden rounded-xl border border-line bg-white shadow-xl" aria-label="Open the editor demo">
        <span class="flex items-center gap-1.5 border-b border-line bg-panel px-3 py-2" aria-hidden="true">
          <span class="h-2.5 w-2.5 rounded-full bg-[#f87171]"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-[#fbbf24]"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-[#34d399]"></span>
          <span class="ml-3 rounded bg-white px-2 py-0.5 text-[11px] text-faint">app.wardprogram.com</span>
        </span>
        <video class="block aspect-[1560/1500] h-auto w-full" data-autoplay muted loop playsinline preload="none" width={editorDesktopVideo.width} height={editorDesktopVideo.height} poster={videoFiles(editorDesktopVideo).poster} aria-label={editorDesktopVideo.label}>
          <source src={videoFiles(editorDesktopVideo).webm} type="video/webm" />
          <source src={videoFiles(editorDesktopVideo).mp4} type="video/mp4" />
        </video>
      </a>
      <figcaption class="mt-4 text-center text-sm font-semibold text-muted">You make it here</figcaption>
    </figure>
    <!-- A still beside the editor video: two videos playing side by side pull the eye both ways.
         Elegant, the template the editor video ends on. The member video has its own section. -->
    <figure class="m-0 w-[200px] shrink-0 lg:w-[250px]">
      <ShowcasePhone
        src="/images/program-templates/elegant.webp"
        alt="The program members see, with the Elegant template: the ward photo, Beehive Ward, the leaders, and the opening hymn."
        width={780}
        height={2468}
        tabBar="/images/program-templates/tab-bar-light.webp"
        eager
      />
      <figcaption class="mt-4 text-center text-sm font-semibold text-muted">Members see this</figcaption>
    </figure>
  </div>
</section>

{:else}
<!-- ── Hero: the editor and the program together ── -->
<section class="px-4 pb-16 pt-12 md:px-8 md:pt-16 lg:pb-24 lg:pt-20">
  <div class="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
    <div class="text-center lg:text-left">
      <p class="mb-4 text-sm font-semibold uppercase tracking-wider text-brass-ink">For whoever makes the program each week</p>
      <h1 class="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">{h1}</h1>
      <p class="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted lg:mx-0">Type this Sunday's names and hymns once. Members scan a QR code in the chapel and the sacrament meeting program opens on their phones, with no app and no login. Anyone who wants paper gets the same program, printed and folded.</p>
      <div class="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
        <OutlineButton href={LINKS.signUp} text="Start free for {PRICE.trialDays} days" variant="primary" size="lg" cta="start_free_trial" ctaLocation="hero" />
        <OutlineButton href={LINKS.editorDemo} text="Try the editor" variant="outline" size="lg" cta="try_editor_demo" ctaLocation="hero" />
      </div>
      {@render terms()}
    </div>
    <!-- Phones get only the member program: the editor shot is unreadable that small. -->
    <div class="mx-auto w-[240px] md:hidden">
      <ShowcasePhone {...program} eager />
    </div>
    <div class="relative hidden pb-12 pr-16 md:block lg:pb-16">
      <a href={LINKS.editorDemo} data-cta="try_editor_demo" data-cta-location="hero_image" class="block overflow-hidden rounded-xl border border-line bg-white shadow-xl" aria-label="Open the editor demo">
        <span class="flex items-center gap-1.5 border-b border-line bg-panel px-3 py-2" aria-hidden="true">
          <span class="h-2.5 w-2.5 rounded-full bg-[#f87171]"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-[#fbbf24]"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-[#34d399]"></span>
          <span class="ml-3 rounded bg-white px-2 py-0.5 text-[11px] text-faint">app.wardprogram.com</span>
        </span>
        <img src={shots.bulletin.src} alt={shots.bulletin.alt} width={shots.bulletin.width} height={shots.bulletin.height} fetchpriority="high" class="block h-auto w-full" />
      </a>
      <ShowcasePhone {...program} class="absolute -bottom-2 right-0 w-[34%] max-w-[230px]" eager />
      <p class="absolute bottom-3 left-6 m-0 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white shadow lg:bottom-5">You edit here</p>
      <p class="absolute -bottom-11 right-[17%] m-0 translate-x-1/2 whitespace-nowrap rounded-full bg-brass px-3 py-1 text-xs font-semibold text-navy shadow">Members see this</p>
    </div>
  </div>
</section>

{/if}

{#snippet terms()}
  <p class="mt-4 mb-0 text-sm font-medium text-ink-soft">No credit card. Then <a href="/pricing" class="text-link underline underline-offset-2 hover:text-navy-strong">{PRICE.display} a {PRICE.period} for the whole ward</a>, every editor included.</p>
  <p class="mt-1.5 mb-0 text-sm text-muted">No public list of wards. <a href="/private-ward-program" class="text-link underline underline-offset-2 hover:text-navy-strong">See how privacy works</a>.</p>
  <p class="mt-1.5 mb-0 text-sm text-muted">For wards and branches of The Church of Jesus Christ of Latter-day Saints. Independent, not an official Church product.</p>
{/snippet}

<!-- ── Trust Strip ── -->
<section aria-label="Highlights" class="border-y border-line bg-page px-4 py-5">
  <ul class="mx-auto m-0 flex max-w-5xl list-none flex-wrap items-center justify-center gap-x-8 gap-y-3 p-0 text-sm font-medium text-muted">
    {#each ['Make it on your phone or computer', 'Six templates, all editable', 'Prints as a folded program', 'No ads'] as item (item)}
      <li class="flex items-center gap-2">
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-brass-ink"><path d="M20 6 9 17l-5-5"/></svg>
        {item}
      </li>
    {/each}
  </ul>
</section>

{#if video}
<!-- ── Make it on your phone ── -->
<section aria-labelledby="phone-editor-heading" class="bg-white px-4 py-16 md:py-20">
  <div class="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
    <div class="text-center md:text-left">
      <h2 id="phone-editor-heading" class="mb-4 text-3xl font-bold text-navy md:text-4xl">Finish it in the hall after ward council</h2>
      <p class="mx-auto mb-4 max-w-xl text-lg leading-relaxed text-muted md:mx-0">Tap + to add a speaker and type the name. Drag any block to move it. Preview shows what members will see, and Save puts it on their phones.</p>
      <p class="mx-auto max-w-xl text-lg leading-relaxed text-muted md:mx-0">A speaker cancels at 8 a.m.? Change the name and press Save. Everyone who opens the program after that sees the new one.</p>
    </div>
    <div class="mx-auto w-[250px] md:w-[270px]">
      <VideoPhone video={editorPhoneVideo} />
    </div>
  </div>
</section>

<!-- ── What members see (larger screens; phones see this video in the hero) ── -->
<section aria-labelledby="members-heading" class="hidden bg-page px-4 py-16 md:block md:py-20">
  <div class="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-[auto_1fr]">
    <div class="w-[270px]">
      <VideoPhone video={programPhoneVideo} />
    </div>
    <div>
      <h2 id="members-heading" class="mb-4 text-3xl font-bold text-navy md:text-4xl">What members open on Sunday</h2>
      <p class="mb-4 max-w-xl text-lg leading-relaxed text-muted">They scan the code by the chapel doors, and this week's program opens in the browser. Tap a hymn number and the hymn opens, including the new ones from <cite>Hymns—For Home and Church</cite>.</p>
      <p class="max-w-xl text-lg leading-relaxed text-muted">Announcements and ward contacts each have a tab. Anyone who likes dark mode can turn it on in Settings.</p>
    </div>
  </div>
</section>
{/if}

<!-- ── Paper ── -->
<section id="paper" aria-labelledby="paper-heading" class="scroll-mt-20 bg-white px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-5xl">
    <div class="mb-10 text-center md:mb-12">
      <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brass-ink">For members who still like paper</p>
      <h2 id="paper-heading" class="mb-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">The same program, folded on paper</h2>
      <p class="mx-auto m-0 max-w-2xl text-lg leading-relaxed text-muted">Press Print and the program you already made comes out on one sheet, both sides, ready to fold. The agenda and announcements go inside, and contacts and your QR code go on the back. Leave off anything you like, or download a PDF.</p>
    </div>
    <PaperProgram />
    <p class="mt-8 mb-0 text-center text-base"><a href="/printable-sacrament-meeting-program" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">Watch how to print your sacrament meeting program</a></p>
  </div>
</section>

<!-- ── Pick a look ── -->
<section id="looks" aria-labelledby="looks-heading" class="looks scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
    <div class="order-1 text-center lg:text-right">
      <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brass-ink">Six templates</p>
      <h2 id="looks-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Pick a look. Change it any week.</h2>
      <p class="m-0 text-base text-muted md:text-lg">See a small sketch of your own program in each one before you choose. When you switch, your names, hymns, and headings stay put.</p>
      <p class="mb-0 mt-3 text-base text-muted md:text-lg"><a href="/ward-program-templates" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">See all six sacrament meeting program templates</a>.</p>
    </div>
    <div class="order-3 mx-auto w-[250px] lg:order-2">
      {#each looks as look, i (look.id)}
        <div class="look" data-look={look.id}>
          <ShowcasePhone
            src="/images/program-templates/{look.id}.webp"
            alt="The program with the {look.label} template."
            width={780}
            height={look.height}
            tabBar="/images/program-templates/tab-bar-light.webp"
            eager={i === 0}
          />
        </div>
      {/each}
    </div>
    <fieldset class="order-2 m-0 border-0 p-0 lg:order-3">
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
</section>

<!-- ── Special Sundays ── -->
<section id="special-sundays" aria-labelledby="special-heading" class="scroll-mt-20 bg-white px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
    <div class="text-center md:text-left">
      <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brass-ink">Primary program, Christmas, Easter</p>
      <h2 id="special-heading" class="mb-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">Special Sundays fit, too</h2>
      <p class="mx-auto mb-6 max-w-xl text-lg leading-relaxed text-muted md:mx-0">Nothing in the program is locked, so you can build the meeting the way it will really happen.</p>
      <ul class="mx-auto m-0 grid max-w-xl list-none gap-3 p-0 text-left text-ink-soft md:mx-0">
        {#each specialSundays as item (item)}
          <li class="flex items-start gap-3">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mt-1 shrink-0 text-brass-ink"><path d="M20 6 9 17l-5-5"/></svg>
            {item}
          </li>
        {/each}
      </ul>
    </div>
    <figure class="m-0 mx-auto w-[250px] md:w-[270px]">
      <VideoPhone video={specialSundayVideo} />
      <figcaption class="mt-4 text-center text-sm text-muted">A Christmas program with 15 parts, built from the usual blocks</figcaption>
    </figure>
  </div>
</section>

<!-- ── Comparison Table ── -->
<section id="compare" aria-labelledby="compare-heading" class="scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-5xl">
    <div class="mb-10 text-center">
      <h2 id="compare-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">How it compares</h2>
      <p class="mx-auto max-w-2xl text-base text-muted md:text-lg">Most of the others are free. Ward Program costs {PRICE.display} a {PRICE.period} because hosting it, looking after it, and improving it cost money. <a href="/ward-bulletin-alternatives" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">Compare eleven ward bulletin apps and tools</a>, with sources.</p>
    </div>
    <ComparisonTable names={HOME_ROWS} />
  </div>
</section>


<!-- ── How It Works: three steps with real screens ── -->
<section id="how-it-works" aria-labelledby="how-it-works-heading" class="scroll-mt-20 bg-page px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-6xl">
    <div class="mb-12 text-center">
      <h2 id="how-it-works-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Your first program, in three steps</h2>
      <p class="mx-auto max-w-2xl text-base text-muted md:text-lg">These are the real screens.</p>
    </div>
    <ol class="m-0 grid list-none grid-cols-1 gap-10 p-0 md:grid-cols-3 md:gap-8">
      {#each steps as step (step.n)}
        <li>
          <!-- Phones: a close-up you can read. Larger screens: the whole screen. -->
          <div class="mb-5 overflow-hidden rounded-xl border border-line bg-white shadow-md md:hidden {step.closeUp.fit === 'whole' ? '' : step.closeUp.fit === 'share' ? 'aspect-[6/7]' : 'aspect-[4/3]'}">
            <img
              src={step.closeUp.src}
              alt={step.closeUp.alt}
              width={step.closeUp.width}
              height={step.closeUp.height}
              loading="lazy"
              decoding="async"
              class="block h-auto max-w-none {step.closeUp.fit === 'share' ? 'share-crop' : 'w-full'}"
            />
          </div>
          <img src={step.shot.src} alt={step.shot.alt} width={step.shot.width} height={step.shot.height} loading="lazy" decoding="async" class="relative mb-5 hidden h-auto w-full rounded-lg border border-line bg-white shadow-md hover:-translate-y-0.5 hover:scale-[1.015] hover:shadow-lg motion-safe:transition-[translate,scale,box-shadow] motion-safe:duration-300 md:block" />
          <h3 class="mb-2 flex items-center gap-3 text-lg font-semibold text-ink">
            <span aria-hidden="true" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{step.n}</span>
            {step.title}
          </h3>
          <p class="m-0 text-sm leading-relaxed text-muted md:text-base">{step.body}</p>
        </li>
      {/each}
    </ol>
    <p class="mt-10 text-center text-base text-muted"><a href="/ward-program-tour" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">Take the tour of every screen</a>.</p>
  </div>
</section>

<!-- ── FAQ ── -->
<section id="faq" aria-labelledby="faq-heading" class="scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-3xl">
    <div class="mb-10 text-center">
      <h2 id="faq-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Questions</h2>
    </div>
    <Faq items={homeFaq} />
  </div>
</section>

<!-- ── Articles ── -->
<section id="articles" aria-labelledby="articles-heading" class="scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-4xl">
    <div class="mb-10 text-center">
      <h2 id="articles-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Guides</h2>
      <p class="mx-auto max-w-2xl text-base text-muted md:text-lg">Help with the program itself, whatever you make it with.</p>
    </div>
    <ul class="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
      {#each articles.slice(0, 2) as item (item.page.path)}
        <li><ArticleCard article={item} headingLevel="h3" /></li>
      {/each}
    </ul>
    <p class="mt-8 text-center text-base"><a href="/articles" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">See all guides</a></p>
  </div>
</section>

<CtaBand location="bottom_cta" />
