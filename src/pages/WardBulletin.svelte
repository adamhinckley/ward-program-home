<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Faq from '../lib/Faq.svelte';
  import Figure from '../lib/Figure.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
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
  title="How to make a digital ward bulletin"
  intro="A digital ward bulletin is your sacrament meeting program at a link. Members scan a QR code in the chapel and read it on their phones, and you can fix a hymn on Sunday morning without reprinting anything. Here's what to put in it, how to set it up, and how to keep it private."
  crumb={meta.crumb}
  updated={meta.updated}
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
    <li><strong>You can change it up to the last minute.</strong> A speaker cancels at 8 a.m.? Fix the name on your phone, and everyone who opens the program sees the new one.</li>
    <li><strong>You print only what you need.</strong> Hand paper to the members who want it, not a stack to everyone.</li>
    <li><strong>It works on any phone.</strong> Members scan the code and read it in the browser, with nothing to download.</li>
  </ul>
  <p>If some members prefer paper, Ward Program <a href="/printable-sacrament-meeting-program">prints the same program on a folded sheet</a>. There's a free blank Word template there too.</p>

  <h2>Set it up in four steps</h2>
  <ol>
    <li><strong>Choose a ward bulletin web app.</strong> Pick one that opens in any phone browser with no app or login. Several are free: see <a href="/ward-bulletin-alternatives">ward bulletin apps compared</a>.</li>
    <li><strong>Build this week's bulletin.</strong> Start from a <a href="/ward-program-templates">program template</a>, then add hymns, prayers, speakers, and announcements.</li>
    <li><strong>Post the QR code.</strong> Put it at the chapel doors and foyer, and share the link with your ward. Ask the bishopric to mention it for a few weeks.</li>
    <li><strong>Update it each week.</strong> Change only what's different and save. If your tool keeps the same QR code every week, you print the sign once. Ward Program does. See <a href="/ward-bulletin-qr-code">how to set up a ward bulletin QR code</a>.</li>
  </ol>
  <Figure {...shots.qrSign} variant="medium" />

  <h2>Keep your ward bulletin private</h2>
  <p>Anyone with the link can read it, and links get forwarded. Leave out home addresses, health updates, or anything you wouldn't hand a visitor. Only list leaders' phone numbers if they're okay with it.</p>
  <p>Also check whether the tool has a public ward search. WardBullet and Ward Bulletin App both have one (<a href="/ward-bulletin-alternatives">see the comparison and sources</a>), which helps visitors and also means anyone can look up your ward. Ward Program doesn't: your bulletin opens only from your link or QR code. See <a href="/private-ward-program">how Ward Program handles privacy</a>.</p>
</article>

<section aria-labelledby="bulletin-faq-heading" class="mx-auto box-content max-w-3xl px-4 pb-16 md:px-8">
  <h2 id="bulletin-faq-heading" class="mt-0 mb-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">Frequently asked questions</h2>
  <Faq items={wardBulletinFaq} />
</section>

<RelatedLinks path={meta.path} />

<CtaBand location="bulletin_cta" heading="Make your ward bulletin digital" body="Type this week's names over the sample and see it the way members will. You don't need an account to try it." />
