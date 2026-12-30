<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Faq from '../lib/Faq.svelte';
  import Figure from '../lib/Figure.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';
  import { qrCodeFaq } from '../content/qrCode.js';
  import { shots as tourShots } from '../content/tour.js';
  import { shots } from '../content/wardBulletin.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { faq: qrCodeFaq, aboutApp: false }), article(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="A ward bulletin QR code you print once"
  intro="A QR code is a link you can scan. If the link stays the same every week, so does the code. Print it once, put it by the chapel doors, and members open the current ward bulletin on their phones during sacrament meeting."
  crumb={meta.crumb}
  updated={meta.updated}
/>

<article class="article mx-auto box-content max-w-3xl px-4 py-12 md:px-8 md:py-16">
  <h2 class="mt-0!">Before you print any QR code</h2>
  <p>Whatever tool you use, check these first:</p>
  <ul>
    <li><strong>Does it open the current bulletin every week?</strong> A code for one file or one Sunday has to be reprinted.</li>
    <li><strong>Does it open without an app or login?</strong> Try it on a phone that has never used the tool.</li>
    <li><strong>Can it expire?</strong> Some QR code makers turn a code off when a free trial ends. Make sure yours won't.</li>
  </ul>

  <h2>Get your ward's code from Ward Program</h2>
  <p>Your ward has one link and one QR code. They stay the same when you change the program, and they always open the current one.</p>
  <ol>
    <li>In the editor, open <strong>Share</strong>. It's next to Save, or under <strong>More</strong> on a phone.</li>
    <li>Click <strong>Download QR image</strong>.</li>
    <li>Put the image on a sign in Word, Google Docs, or Canva.</li>
    <li>Print it and scan it with an iPhone and an Android phone before you put it up.</li>
  </ol>
  <Figure {...tourShots.share} />

  <h2>What to put on the sign</h2>
  <ul>
    <li>Your ward's name, especially if wards share the building.</li>
    <li>"This week's ward bulletin", so people know what it opens.</li>
    <li>"Point your phone's camera here. No app or login needed."</li>
  </ul>
  <Figure {...shots.qrSign} variant="medium" />

  <h2>How big, and where</h2>
  <ul>
    <li><strong>Size:</strong> a common rule of thumb is one inch of code for every ten inches of distance. A code scanned from arm's length can be 2 to 3 inches wide. One read from five feet away should be about 6 inches.</li>
    <li><strong>Print:</strong> dark on white, with a white border all around it. Don't stretch it.</li>
    <li><strong>Place:</strong> by the chapel doors and in the foyer, where people can stop for a moment.</li>
    <li><strong>At home:</strong> send the link too, in the ward email or group message.</li>
  </ul>

  <h2>Check on it now and then</h2>
  <p>Look at the sign now and then to make sure nobody has put a sticker over the code. For members without a phone, <a href="/printable-sacrament-meeting-program">print a few copies of the same program</a>. The QR code can go on the back.</p>
  <p>Anyone who scans the code can read the bulletin, so leave out anything you wouldn't hand to a visitor. See <a href="/private-ward-program">who can see your ward's program</a>.</p>
</article>

<section aria-labelledby="qr-faq-heading" class="mx-auto box-content max-w-3xl px-4 pb-16 md:px-8">
  <h2 id="qr-faq-heading" class="mt-0 mb-6 text-2xl font-bold tracking-tight text-ink md:text-3xl">Frequently asked questions</h2>
  <Faq items={qrCodeFaq} />
</section>

<RelatedLinks path={meta.path} />

<CtaBand location="qr_code_cta" heading="Get your ward's QR code" body="It comes with your ward's program. Save this Sunday's program, then download the code from Share." lead="trial" />
