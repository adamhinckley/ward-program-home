<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import ComparisonTable from '../lib/ComparisonTable.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import OutlineButton from '../lib/OutlineButton.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import ShowcasePhone from '../lib/ShowcasePhone.svelte';
  import { crumbsFor, organization, webApplication, webPage, website } from '../lib/schema.js';
  import { releases } from '../content/changelog.js';
  import { COMPARISON_CHECKED, comparisonRows } from '../content/comparison.js';
  import { LINKS, PRICE } from '../content/site.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();

  /** @param {string} date */
  const longDate = (date) =>
    new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

  const benefits = [
    ['It looks good every week.', 'Start from one of six templates, add your own photo, and change anything. Your names and hymns stay put when you switch.'],
    ["It's easy to make.", 'Type the names, pick the hymns, and see what members will see before you save. Do it at a computer or on your phone.'],
    ['Phones and paper come from the same program.', 'Members scan one QR code that never changes. Press Print for a folded copy, with nothing retyped.'],
    ["Your ward isn't in a public list.", "There's no ward search, and program pages ask search engines to leave them out."],
    ['It keeps getting better.', "New features and fixes are part of the price. The last few weeks are listed below."]
  ];

  const latest = releases[0].date;
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  schema={[organization, website, webApplication, webPage(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="LDS ward bulletin apps compared"
  intro="Every other tool on this page is free or has a free plan. Ours, Ward Program, is {PRICE.display} a {PRICE.period} for the whole ward. Here's what that gets you, and when a free one is the better choice."
  crumb={meta.crumb}
  updated={meta.updated}
/>

<section aria-labelledby="value-heading" class="px-4 py-14 md:px-8 md:py-20">
  <div class="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[minmax(0,1fr)_260px] lg:gap-20">
    <div>
      <h2 id="value-heading" class="mt-0 mb-8 text-3xl font-bold tracking-tight text-ink md:text-4xl">What {PRICE.display} a {PRICE.period} gets your ward</h2>
      <ul class="m-0 space-y-5 p-0">
        {#each benefits as [lead, detail] (lead)}
          <li class="flex list-none items-start gap-3">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 shrink-0 text-brass-ink"><path d="M20 6 9 17l-5-5"/></svg>
            <p class="m-0 text-base leading-relaxed text-muted md:text-lg"><strong class="font-semibold text-ink">{lead}</strong> {detail}</p>
          </li>
        {/each}
      </ul>
      <div class="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
        <OutlineButton href={LINKS.signUp} text="Start free for {PRICE.trialDays} days" variant="primary" size="lg" cta="start_free_trial" ctaLocation="alternatives_value" />
        <OutlineButton href={LINKS.editorDemo} text="Try the editor" variant="outline" size="lg" cta="try_editor_demo" ctaLocation="alternatives_value" />
      </div>
      <p class="mt-4 mb-0 text-sm text-muted">No credit card for {PRICE.trialDays} days. One price covers every editor, and members never pay.</p>
    </div>
    <figure class="m-0 mx-auto w-[230px] md:w-full">
      <ShowcasePhone
        src="/images/program-templates/elegant.webp"
        alt="A ward's program on a phone, made with Ward Program's Elegant template: the ward photo, Beehive Ward, the leaders, and the opening hymn."
        width={780}
        height={2468}
        tabBar="/images/program-templates/tab-bar-light.webp"
        eager
      />
      <figcaption class="mt-4 text-center text-sm font-semibold text-muted">What members see</figcaption>
    </figure>
  </div>
</section>

<section aria-labelledby="why-heading" class="bg-page px-4 py-14 md:px-8 md:py-20">
  <div class="mx-auto grid max-w-5xl gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
    <div class="article">
      <h2 id="why-heading" class="mt-0!">Why Ward Program isn't free</h2>
      <p>Keeping programs online costs money every month, for servers, storage, and email. Keeping them working takes time: phones and browsers change, things break, and wards ask for something new.</p>
      <p>Somebody pays for that with every tool. When it's free, it's often the person who built it, out of their own pocket and spare time. That's generous. It also lasts only as long as they can keep it up, and every ward that joins adds to what it costs them.</p>
      <p>We charge a little so Ward Program can last. Your {PRICE.display} goes toward hosting it, looking after it, and building what's next. In a month with four Sundays, that's about 75 cents a Sunday for the whole ward.</p>
      <h3>Three questions to ask about any tool</h3>
      <ul>
        <li><strong>Who pays to keep it online?</strong> For Ward Program, the wards that use it. There are no ads, and we don't sell your data.</li>
        <li><strong>When was it last improved?</strong> Ours was on <time datetime={latest}>{longDate(latest)}</time>.</li>
        <li><strong>Who do you write to when something's wrong?</strong> Us, from the Contact Us page in the editor.</li>
      </ul>
    </div>
    <aside aria-labelledby="recent-heading" class="self-start rounded-2xl border border-line bg-white p-6 shadow-sm md:p-7">
      <h3 id="recent-heading" class="m-0 mb-5 text-lg font-bold text-ink">Recently added</h3>
      <ol class="m-0 space-y-4 p-0">
        {#each releases.slice(0, 6) as release (release.date)}
          <li class="list-none border-l-2 border-brass pl-4">
            <time datetime={release.date} class="text-sm text-muted">{longDate(release.date)}</time>
            <p class="m-0 font-medium leading-snug text-ink">{release.title}</p>
          </li>
        {/each}
      </ol>
      <p class="mt-6 mb-0 text-sm"><a href="/whats-new" class="font-medium text-link underline underline-offset-2 hover:text-navy-strong">See everything that's new</a></p>
    </aside>
  </div>
</section>

<section class="px-4 pt-14 pb-12 md:px-8 md:pt-20 md:pb-16">
  <div class="mx-auto max-w-6xl">
    <h2 class="mb-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">All eleven at a glance</h2>
    <ComparisonTable caption="Ward Program, Ward Agenda, WardBullet, WardBulletin, Ward Bulletin App, Sacrament Meeting Program LDS, Our Program, WardKit, Ward Desk, Canva, and Google Docs compared" />
    <p class="mt-4 text-sm text-muted">Checked on each product's own website or app store listing on <time datetime={COMPARISON_CHECKED}>{longDate(COMPARISON_CHECKED)}</time>, unless another date is given. A dash, "none mentioned", or "not stated" means we didn't find it there. Details may have changed since. Ward Program is not affiliated with any of them.</p>
  </div>
</section>

<article class="article mx-auto box-content max-w-3xl px-4 pb-12 md:px-8">
  <h2 class="mt-0!">Which should you choose?</h2>
  <ul>
    <li><strong>You want a program that's easy to make and looks good on phones and on paper:</strong> Ward Program.</li>
    <li><strong>You want one free tool for the bishopric's whole week:</strong> Ward Agenda. It has speaker history, meeting agendas, and appointments, which Ward Program doesn't (yet).</li>
    <li><strong>You want members to find the bulletin by searching for the ward:</strong> WardBullet or Ward Bulletin App.</li>
    <li><strong>You want to design every detail of a printed page yourself:</strong> Canva.</li>
  </ul>

  <h2>The other tools, one by one</h2>
  <h3>Ward Agenda</h3>
  <p><a href="https://wardagenda.com/" rel="noopener nofollow">Ward Agenda</a> is free, with no paid tier. A former ward clerk built it and <a href="https://wardagenda.com/about" rel="noopener nofollow">describes it</a> as "a personal project of faith and service". It makes a program to print or open with a QR code, can email it to members on Saturday evening, and handles speaker history, bishopric agendas, and appointments.</p>
  <p><strong>Ward Agenda or Ward Program?</strong> Ward Agenda does more jobs. Ward Program does one, and puts all its work into how the program looks and how easy it is to make. <a href={LINKS.editorDemo}>Try our editor</a> beside it and see which you'd rather open every week.</p>

  <h3>WardBullet</h3>
  <p><a href="https://www.wardbullet.com/" rel="noopener nofollow">WardBullet</a> is free. Its maker is a retired software developer who says they were <a href="https://www.wardbullet.com/about" rel="noopener nofollow">"never really interested in making money on this project"</a>. Members read programs in a browser or an optional app, and it exports a PDF to print. Anyone can look up a ward with its "Find Ward" search, though ward business is <a href="https://www.wardbullet.com/faqs" rel="noopener nofollow">hidden except from people you approve</a>.</p>
  <p><strong>Looking for a WardBullet alternative</strong> without a public search? Ward Program has none, and your ward's program opens only from your link or QR code.</p>

  <h3>WardBulletin</h3>
  <p><a href="https://wardbulletin.com/" rel="noopener nofollow">WardBulletin</a> is free. You can start without an account, and an account adds saved bulletins, a link, and a QR code. It makes foldable PDFs, and members can <a href="https://wardbulletin.com/how-to-use" rel="noopener nofollow">send in announcements</a> for an editor to approve. It suits a ward that wants members to submit their own.</p>

  <h3>Ward Bulletin App</h3>
  <p><a href="https://wardbulletin.app/home" rel="noopener nofollow">Ward Bulletin App</a> is a free website for ward and stake bulletins, with a public "Find Bulletin" search. Its editor had a tool to create a QR code when we last opened it on November 25, 2026.</p>

  <h3>Sacrament Meeting Program LDS</h3>
  <p><a href="https://apps.apple.com/us/app/sacrament-meeting-program-lds/id1339829908" rel="noopener nofollow">Sacrament Meeting Program LDS</a> is a free app that makes a two-page program to print, with a QR code for the phone version. Its App Store listing shows the last update in August 2020.</p>

  <h3>Our Program</h3>
  <p><a href="https://www.ourprogram.app/" rel="noopener nofollow">Our Program</a> is free, by invitation. One program becomes a folded booklet, a page for phones, and a sheet for whoever is conducting. It suits a bishopric that wants the ward business written out to read.</p>

  <h3>WardKit</h3>
  <p><a href="https://wardkit.app/features/programs/" rel="noopener nofollow">WardKit</a> says it is "free as we grow". It makes a program to print or share, plus a conducting script, sign-up sheets, and shared notes. It suits a ward that also wants sign-ups.</p>

  <h3>Ward Desk</h3>
  <p><a href="https://weakthings.com/pages/about-ward-desk" rel="noopener nofollow">Ward Desk</a> is free for wards that join now. Each calling adds its part (speakers, music, announcements, missionary meals, building cleaning), and members get one page with the bulletin on it.</p>

  <h3>Canva and Google Docs</h3>
  <p><a href="https://www.canva.com/qr-code-generator/" rel="noopener nofollow">Canva</a> gives you full control of a printed design and can make QR codes whose link you change later. <a href="https://workspace.google.com/products/docs/" rel="noopener nofollow">Google Docs</a> is a plain document you share by link. Neither is made for sacrament meeting, so you lay out the program yourself. Our <a href="/printable-sacrament-meeting-program#word">free Word template</a> is a head start.</p>

  <h2>Sources</h2>
  <ul>
    {#each comparisonRows.filter((row) => !row.featured) as row (row.name)}
      <li>{row.name}: {#each row.sources as source, i (source.href)}{i ? ', ' : ''}<a href={source.href} rel="noopener nofollow">{source.label}</a>{/each}</li>
    {/each}
  </ul>
</article>

<RelatedLinks path={meta.path} />

<CtaBand location="alternatives_cta" heading="See the difference for yourself" body="Open the editor without an account, or use it with your ward for four Sundays, free." />
