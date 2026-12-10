<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Faq from '../lib/Faq.svelte';
  import Figure from '../lib/Figure.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { shots, wardBulletinFaq } from '../content/wardBulletin.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { faq: wardBulletinFaq, aboutApp: false }), article(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="Digital ward bulletin: how to make a digital sacrament meeting program"
  intro="Many Latter-day Saint wards call the sacrament meeting program the ward bulletin. Here's how to make a digital ward bulletin (your digital sacrament meeting program) that members open on their phones with a QR code, and how to keep it private."
  crumb={meta.crumb}
  updated={meta.published}
  dateLabel="Published"
/>

<article class="article mx-auto box-content max-w-3xl px-4 py-12 md:px-8 md:py-16">
  <h2 class="mt-0!">What goes in a ward bulletin</h2>
  <ul>
    <li>Ward name and date</li>
    <li>Presiding, conducting, chorister, and organist or pianist</li>
    <li>Hymns (with numbers) and musical numbers</li>
    <li>Prayers and speakers, in order</li>
    <li>Announcements</li>
    <li>Leader contacts (optional)</li>
  </ul>
  <Figure {...shots.phone} variant="phone" />
  <p>For the usual meeting order, see <a href="/how-to-make-a-sacrament-meeting-program">how to make a sacrament meeting program</a>.</p>

  <h2>Why go digital</h2>
  <ul>
    <li><strong>No printing or folding</strong> every week.</li>
    <li><strong>Last-minute changes are easy.</strong> Fix a speaker or hymn on Sunday morning and everyone sees it.</li>
    <li><strong>Works on any phone.</strong> Members scan a QR code and read it in their phone's browser. Nothing to download.</li>
  </ul>
  <p>Some wards keep a few paper copies for members who prefer them.</p>

  <h2>Set it up in four steps</h2>
  <ol>
    <li><strong>Choose a ward bulletin web app.</strong> Pick one that opens in any phone browser with no download or login, and that doesn't list your ward in a public search.</li>
    <li><strong>Build this week's bulletin.</strong> Add hymns, prayers, speakers, and announcements. Next week, change only what's different.</li>
    <li><strong>Post the QR code.</strong> Put it at the chapel doors and foyer, and share the link with your ward. Ask the bishopric to mention it for a few weeks.</li>
    <li><strong>Update it each week.</strong> The same QR code always opens the current bulletin, so you only print the code once.</li>
  </ol>
  <Figure {...shots.qrSign} variant="medium" />

  <h2>Keep your ward bulletin private</h2>
  <p>Anyone with the link can read it, and links get forwarded. Leave out home addresses, health updates, or anything you wouldn't hand a visitor. Only list leaders' phone numbers if they're okay with it.</p>
  <p>Also check for a public "find your ward" search. WardBullet and Ward Bulletin App both have one, so anyone can look up your ward. Ward Program doesn't: your bulletin opens only from your link or QR code. See <a href="/private-ward-program">how privacy works</a> or <a href="/ward-bulletin-alternatives">compare the options</a>.</p>
</article>

<section aria-labelledby="bulletin-faq-heading" class="mx-auto box-content max-w-3xl px-4 pb-16 md:px-8">
  <h2 id="bulletin-faq-heading" class="mt-0 mb-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">Frequently asked questions</h2>
  <Faq items={wardBulletinFaq} />
</section>

<CtaBand location="bulletin_cta" heading="Make your ward bulletin digital" />
