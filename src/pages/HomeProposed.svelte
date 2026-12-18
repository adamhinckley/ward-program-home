<script>
  import OutlineButton from '../lib/OutlineButton.svelte';
  import FeatureCard from '../lib/FeatureCard.svelte';
  import ArticleCard from '../lib/ArticleCard.svelte';
  import ComparisonTable from '../lib/ComparisonTable.svelte';
  import Faq from '../lib/Faq.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Seo from '../lib/Seo.svelte';
  import { organization, webApplication, webPage, website } from '../lib/schema.js';
  import { homeFaq } from '../content/faq.js';
  import { articles } from '../content/articles.js';
  import { LINKS, PRICE } from '../content/site.js';
  import ShowcasePhone from '../lib/ShowcasePhone.svelte';
  import VideoPhone from '../lib/VideoPhone.svelte';
  import { editorDesktopVideo, editorPhoneVideo, programPhoneVideo, specialSundayVideo, videoFiles } from '../content/videos.js';
  import { shots } from '../content/tour.js';

  /** @type {{ meta: import('./meta.js').PageMeta, video?: boolean }} */
  let { meta, video = false } = $props();


  const h1 = 'Sacrament meeting programs that are easy to make and beautiful on every phone';

  const program = {
    src: '/images/tour/program-agenda.webp',
    width: 780,
    height: 1688,
    alt: 'The program members see: a picture of the Savior, Maple Grove Ward, December 20, 2026, the leaders, the opening hymn and prayer, and tabs for Agenda, Announcements, Contacts, and Settings.'
  };


  const specialSundays = [
    'Add only the blocks you need, in any order, and drag them to rearrange.',
    'Rename any label: "Narration · Luke 2:1–7" instead of "Speaker".',
    'Add headings like "Christmas Program", in a card or on their own between cards.',
    'Show each musical number with who is performing and directions for the congregation.',
    'Leave out the talks, or anything else that isn\'t happening that week.'
  ];

  const looks = [
    { id: 'simple', label: 'Simple', height: 2168 },
    { id: 'sections', label: 'Sections', height: 2352 },
    { id: 'fine-lines', label: 'Fine lines', height: 2488 },
    { id: 'classic', label: 'Classic', height: 2384 },
    { id: 'elegant', label: 'Elegant', height: 2468 },
    { id: 'elegant-dark', label: 'Elegant (dark mode)', height: 2468, dark: true },
    { id: 'cover-photo', label: 'Cover photo', height: 2490 }
  ];

  const steps = [
    { n: 1, title: 'Fill in names and hymns', body: 'Drag in the blocks your meeting needs, then type the names and hymn numbers. From a computer or your phone.', shot: shots.bulletin, closeUp: { src: '/images/tour/fill-in.webp', width: 720, height: 1560, alt: 'The editor on a phone: Fill in, with boxes for the image, ward name, date, and each leader and name.', fit: 'top' } },
    { n: 2, title: 'Pick a template', body: 'Choose a starting look, then change anything: add or remove blocks, rename labels, and drag them into a new order. Your names and hymns stay when you switch.', shot: shots.templates, closeUp: { src: '/images/program-templates/templates-dialog.webp', width: 1536, height: 1688, alt: 'The Templates dialog: Simple, Sections, Fine lines, Classic, Elegant, and Cover photo, each with a sketch and one line about it.', fit: 'whole' } },
    { n: 3, title: 'Print one QR code', body: 'Put it up in the chapel once. Each Sunday members scan it and the current program opens. No download.', shot: shots.share, closeUp: { src: shots.share.src, width: 1600, height: 1000, alt: shots.share.alt, fit: 'share' } }
  ];

  const programFeatures = [
    'Your ward name, the date, and an optional image',
    'Callings paired with names: presiding, conducting, prayers, speakers, and more',
    'Hymns with numbers, titles, and links, plus musical numbers with performers',
    'Ward announcements',
    'Ward contacts for the bishopric, clerks, and organization leaders',
    'Fast and testimony meetings, baby blessings, ward business, or anything else your meeting needs',
    'Drag-and-drop sections you can add and rearrange each week',
    'Invite other ward leaders to help edit'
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
    <p class="mb-4 text-sm font-semibold uppercase tracking-wider text-brass-ink">Ready in minutes. Made for phones.</p>
    <h1 class="mb-6 text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">{h1}</h1>
    <p class="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted">Fill in names and hymns, pick a template, and press Save. Members scan a QR code and the ward bulletin opens on their phone, with nothing to download. Built for wards and branches of The Church of Jesus Christ of Latter-day Saints.</p>
    <div class="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
      <OutlineButton href={LINKS.signUp} text="Start Free Trial" variant="primary" size="lg" cta="start_free_trial" ctaLocation="hero" />
      <OutlineButton href={LINKS.editorDemo} text="Try the Editor Demo" variant="outline" size="lg" cta="try_editor_demo" ctaLocation="hero" />
    </div>
    <p class="mt-4 text-sm font-medium text-link">Free for {PRICE.trialDays} days, no credit card. The demo needs no account.</p>
  </div>
  <!-- Phones get only the member program: the editor is unreadable that small. -->
  <figure class="mx-auto mt-12 w-[240px] md:hidden">
    <VideoPhone video={programPhoneVideo} eager />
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
        <video class="block aspect-[1300/874] h-auto w-full" autoplay muted loop playsinline preload="auto" width={editorDesktopVideo.width} height={editorDesktopVideo.height} poster={videoFiles(editorDesktopVideo).poster} aria-label={editorDesktopVideo.label}>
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
      <p class="mb-4 text-sm font-semibold uppercase tracking-wider text-brass-ink">Ready in minutes. Made for phones.</p>
      <h1 class="mb-6 text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">{h1}</h1>
      <p class="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted lg:mx-0">Fill in names and hymns, pick a template, and press Save. Members scan a QR code and the ward bulletin opens on their phone, with nothing to download. Built for wards and branches of The Church of Jesus Christ of Latter-day Saints.</p>
      <div class="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4 lg:justify-start">
        <OutlineButton href={LINKS.signUp} text="Start Free Trial" variant="primary" size="lg" cta="start_free_trial" ctaLocation="hero" />
        <OutlineButton href={LINKS.editorDemo} text="Try the Editor Demo" variant="outline" size="lg" cta="try_editor_demo" ctaLocation="hero" />
      </div>
      <p class="mt-4 text-sm font-medium text-link">Free for {PRICE.trialDays} days, no credit card. The demo needs no account.</p>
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

<!-- ── Trust Strip ── -->
<section aria-label="Highlights" class="border-y border-line bg-page px-4 py-5">
  <ul class="mx-auto m-0 flex max-w-3xl list-none flex-wrap items-center justify-center gap-x-8 gap-y-3 p-0 text-sm font-medium text-muted">
    {#each ['Ready in minutes', 'Fully editable templates', 'Edit from your phone', 'No app to download'] as item (item)}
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
      <h2 id="phone-editor-heading" class="mb-4 text-3xl font-bold text-navy md:text-4xl">Make the whole program from your phone</h2>
      <p class="mx-auto mb-4 max-w-xl text-lg leading-relaxed text-muted md:mx-0">Tap + to add a speaker and type the name. Switch to Arrange and drag any block into a new place. The editor is made for phones, so you can finish the program in the hall after ward council.</p>
      <p class="mx-auto max-w-xl text-lg leading-relaxed text-muted md:mx-0">Press Save and members see the new program right away. Preview shows exactly what they'll see.</p>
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
      <p class="mb-4 max-w-xl text-lg leading-relaxed text-muted">Members scan the QR code in the chapel and this week's ward bulletin opens on their phone, with nothing to download. Hymn numbers link to the hymn, so nobody has to look it up.</p>
      <p class="max-w-xl text-lg leading-relaxed text-muted">Announcements and ward contacts are a tap away, and anyone who likes dark mode can turn it on in Settings.</p>
    </div>
  </div>
</section>
{/if}

<!-- ── Pick a look ── -->
<section id="looks" aria-labelledby="looks-heading" class="looks scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
    <div class="order-1 text-center lg:text-right">
      <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brass-ink">Start from a template, change anything</p>
      <h2 id="looks-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Pick a look your ward will love</h2>
      <p class="m-0 text-base text-muted md:text-lg">Six templates in light or dark: cards, lines between the parts, and your ward's photo. Switch any week. <a href="/ward-program-templates" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">See every template</a>.</p>
      <p class="mb-0 mt-3 text-base text-muted md:text-lg">A template is only the starting look. Every part stays yours to change: add or remove blocks, rename any label, and drag them into any order.</p>
    </div>
    <div class="order-3 mx-auto w-[250px] lg:order-2">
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
      <p class="mx-auto mb-6 max-w-xl text-lg leading-relaxed text-muted md:mx-0">Some Sundays don't follow the usual agenda. Build the meeting the way it will really happen. Nothing in the program is locked.</p>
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

<!-- ── Features ── -->
<section id="features" aria-labelledby="features-heading" class="scroll-mt-20 bg-page px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-6xl">
    <div class="mb-12 text-center">
      <h2 id="features-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Everything your ward needs</h2>
      <p class="mx-auto max-w-2xl text-base text-muted md:text-lg">Everything a sacrament meeting program or ward bulletin needs, and nothing you have to learn.</p>
    </div>
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
      <FeatureCard
        title="Easy to make"
        body="Drag in blocks, fill in names and hymns, and see the result in Preview. Works on a computer or right from your phone."
      >
        {#snippet icon()}
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
        {/snippet}
      </FeatureCard>
      <FeatureCard
        title="Beautiful on every phone"
        body="Cards, tabs, your ward's photo, and light or dark mode. Hymns link straight to the words and music."
      >
        {#snippet icon()}
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
        {/snippet}
      </FeatureCard>
      <FeatureCard
        title="Share with one scan"
        body="Print one QR code for the chapel. Members scan it and the program opens in their browser, on any iPhone or Android."
      >
        {#snippet icon()}
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><path d="M14 14h2v2h-2z"/><path d="M20 14h2v2h-2z"/><path d="M14 20h2v2h-2z"/><path d="M20 20h2v2h-2z"/><path d="M17 17h2v2h-2z"/></svg>
        {/snippet}
      </FeatureCard>
    </div>
    <p class="mx-auto mt-8 max-w-3xl text-center text-base text-muted">
      <svg aria-hidden="true" class="mr-1 inline-block align-[-2px] text-brass-ink" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      Private by default: there is no public directory of wards, and programs stay out of search engines. <a href="/private-ward-program" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">How privacy works</a>.
    </p>
    <div class="mx-auto mt-12 max-w-4xl rounded-xl border border-line bg-white p-6 md:p-8">
      <h3 class="m-0 mb-4 text-lg font-semibold text-ink">What goes in your program</h3>
      <ul class="m-0 grid list-none grid-cols-1 gap-x-8 gap-y-3 p-0 text-ink-soft sm:grid-cols-2">
        {#each programFeatures as feature (feature)}
          <li class="flex items-start gap-3">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mt-1 shrink-0 text-brass-ink"><path d="M20 6 9 17l-5-5"/></svg>
            {feature}
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<!-- ── Comparison Table ── -->
<section id="compare" aria-labelledby="compare-heading" class="scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-5xl">
    <div class="mb-10 text-center">
      <h2 id="compare-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Compare your options</h2>
      <p class="mx-auto max-w-2xl text-base text-muted md:text-lg">See how Ward Program compares on features, sharing, and cost. <a href="/ward-bulletin-alternatives" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">Read the full comparison</a>.</p>
    </div>
    <ComparisonTable />
  </div>
</section>


<!-- ── How It Works: three steps with real screens ── -->
<section id="how-it-works" aria-labelledby="how-it-works-heading" class="scroll-mt-20 bg-page px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-6xl">
    <div class="mb-12 text-center">
      <h2 id="how-it-works-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Your first program in a few minutes</h2>
      <p class="mx-auto max-w-2xl text-base text-muted md:text-lg">Three steps, shown on the real screens.</p>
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
          <img src={step.shot.src} alt={step.shot.alt} width={step.shot.width} height={step.shot.height} loading="lazy" decoding="async" class="relative mb-5 hidden h-auto w-full rounded-lg border border-line bg-white shadow-md hover:z-10 hover:scale-150 hover:shadow-2xl motion-safe:transition-[scale,box-shadow] motion-safe:duration-300 md:block {step.n === 1 ? 'origin-left' : step.n === 3 ? 'origin-right' : 'origin-center'}" />
          <h3 class="mb-2 flex items-center gap-3 text-lg font-semibold text-ink">
            <span aria-hidden="true" class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">{step.n}</span>
            {step.title}
          </h3>
          <p class="m-0 text-sm leading-relaxed text-muted md:text-base">{step.body}</p>
        </li>
      {/each}
    </ol>
    <p class="mt-10 text-center text-base text-muted"><a href="/ward-program-tour" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">Take the tour of every screen</a>, or read <a href="/how-to-make-a-sacrament-meeting-program" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">how to make a sacrament meeting program</a>.</p>
  </div>
</section>

<!-- ── Articles ── -->
<section id="articles" aria-labelledby="articles-heading" class="scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-4xl">
    <div class="mb-10 text-center">
      <h2 id="articles-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Articles</h2>
      <p class="mx-auto max-w-2xl text-base text-muted md:text-lg">Guides for putting together your program, and what's new in Ward Program.</p>
    </div>
    <ul class="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
      {#each articles.slice(0, 2) as item (item.page.path)}
        <li><ArticleCard article={item} headingLevel="h3" /></li>
      {/each}
    </ul>
    <p class="mt-8 text-center text-base"><a href="/articles" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">See all articles</a></p>
  </div>
</section>

<CtaBand location="bottom_cta" body="Make your program in minutes and share it on every phone." />

<!-- ── FAQ ── -->
<section id="faq" aria-labelledby="faq-heading" class="scroll-mt-20 px-4 py-16 md:px-8 md:py-20 lg:py-24">
  <div class="mx-auto max-w-3xl">
    <div class="mb-10 text-center">
      <h2 id="faq-heading" class="mb-3 text-3xl font-bold tracking-tight text-ink md:text-4xl">Frequently asked questions</h2>
      <p class="mx-auto max-w-xl text-base text-muted md:text-lg">Everything you need to know about Ward Program.</p>
    </div>
    <Faq items={homeFaq} />
  </div>
</section>


