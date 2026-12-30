<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import Faq from '../lib/Faq.svelte';
  import Figure from '../lib/Figure.svelte';
  import OutlineButton from '../lib/OutlineButton.svelte';
  import PaperProgram from '../lib/PaperProgram.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import NarratedVideo from '../lib/NarratedVideo.svelte';
  import { article, crumbsFor, organization, webPage, website, videoObject } from '../lib/schema.js';
  import { WORD_FILE, WORD_FILE_NAME, printableFaq, samplePaper, stepShots as shots, wordTemplate } from '../content/printableProgram.js';
  import { LINKS, PRICE } from '../content/site.js';
  import { printVideo, videoFiles } from '../content/videos.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { faq: printableFaq, aboutApp: false }), article(meta), videoObject(meta, printVideo, videoFiles(printVideo)), crumbsFor(meta)]}
/>

<PageHeader
  title="How to print your sacrament meeting program"
  intro="Make your ward bulletin once. Members open it on their phones, and the same program prints on one folded sheet for anyone who likes paper. Watch the video, or follow the steps."
  crumb={meta.crumb}
  updated={meta.updated}
/>

<article class="article mx-auto box-content max-w-5xl px-4 py-12 md:px-8 md:py-16">
  <NarratedVideo video={printVideo} ctaLocation="printable_program" />

  <div class="mx-auto mt-10 max-w-3xl">
    <div class="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
      <OutlineButton href={LINKS.signUp} text="Start free for {PRICE.trialDays} days" variant="primary" size="lg" cta="start_free_trial" ctaLocation="printable_program" />
      <OutlineButton href="#word" text="Get the free Word template" variant="outline" size="lg" />
    </div>
    <p class="mt-4! mb-0! text-center text-sm! text-muted">No credit card. Then {PRICE.display} a {PRICE.period} for the whole ward, printing included.</p>

    <h2>What you'll print</h2>
    <p>One letter-size sheet (8½ × 11 inches), turned sideways, printed on both sides, and folded in half. The front has your picture, ward name, and the date. The agenda and announcements are inside. Ward contacts and your QR code are on the back.</p>
  </div>

  <div class="my-10"><PaperProgram paper={samplePaper} /></div>

  <div class="mx-auto max-w-3xl">
    <h2 id="steps" class="scroll-mt-24">Print it, step by step</h2>
    <p>Nothing you do in the print window changes the program on members' phones.</p>

    <h3>1. Click Print</h3>
    <p>Fill in this week's program, then click <strong>Print</strong> at the top of the editor. On a phone, tap <strong>More</strong>, then <strong>Print the program</strong>.</p>
    <Figure {...shots.print} />

    <h3>2. Look it over</h3>
    <p><strong>Both sides</strong> shows the flat sheet. <strong>Folded</strong> shows the program the way members will hold it. The text is sized to fit, and anything that still doesn't fit is marked "Won't fit" and won't print. The next steps make room.</p>
    <Figure {...shots.look} />

    <h3>3. Leave off the pictures</h3>
    <p>Photos take the most space. Under <strong>Announcements</strong>, uncheck <strong>Pictures</strong>.</p>
    <Figure {...shots.pictures} />

    <h3>4. Uncheck what can wait</h3>
    <p>Still too long? Uncheck any announcement that doesn't need to be on paper. When everything fits, the window tells you the size of the text. Leave off a little more and the text gets bigger. <strong>Put everything back</strong> undoes it all.</p>
    <Figure {...shots.uncheck} />

    <h3>5. Shorten an announcement for paper</h3>
    <p>In <strong>Both sides</strong>, point at a line on the paper and click <strong>Edit</strong>. You can also open the announcement in the list and edit it there. A shortened announcement is a good place to point people to the QR code. <strong>Use original</strong> brings your words back.</p>
    <Figure {...shots.edit} />

    <h3>6. Choose where the QR code goes</h3>
    <p>Pick <strong>Front</strong>, <strong>Back</strong>, or <strong>Off</strong>. It opens the full program, with the photos and announcements you left off the paper.</p>
    <Figure {...shots.qr} />

    <h3>7. Give a long program both pages</h3>
    <p>For Christmas or the Primary program, set <strong>Right page</strong> to <strong>More agenda</strong>. The agenda fills both inside pages, and announcements don't print. Choose <strong>Both</strong> to put announcements under the end of the agenda.</p>
    <Figure {...shots.long} />

    <h3>8. Print two-sided, then fold</h3>
    <p>Click <strong>Print</strong>. In your printer's window, choose <strong>two-sided</strong> and <strong>flip on short edge</strong>. Fold each sheet in half with the front facing out. Print one copy first to check it.</p>
    <Figure {...shots.flip} />

    <h3>9. Or send it to someone else to print</h3>
    <p>Click <strong>Download PDF</strong> and send them the file. They print it the same way: two-sided, flipped on the short edge.</p>
    <Figure {...shots.pdf} />

    <h2>Printing from your phone</h2>
    <p>The steps are the same. <strong>What prints</strong> has the list, and <strong>Preview</strong> shows the paper.</p>
    <div class="grid items-start gap-x-8 sm:grid-cols-2">
      <Figure {...shots.phoneMore} variant="phone" />
      <Figure {...shots.phonePrint} variant="phone" />
    </div>

    <h2 id="word" class="scroll-mt-24">Free Word template</h2>
    <p>Would you rather type it yourself? This is the same folded layout as a blank Word file, with the front, agenda, announcements, and contacts in place. No sign-up.</p>
    <p><a href={WORD_FILE} download={WORD_FILE_NAME} data-cta="download_template" data-cta-location="printable_program">Download the sacrament meeting program template (Word)</a></p>
    <p>Replace the parts in [brackets], add a picture to the front, and print it two-sided, flipped on the short edge. It also opens in Pages and Google Docs.</p>
    <Figure {...wordTemplate} variant="medium" />

    <h2>What to leave off a paper program</h2>
    <p>Programs get left on benches. Leave out home addresses, health news, and the names of people being released or sustained, and ask before you print someone's phone number.</p>

    <h2>Common questions</h2>
    <Faq items={printableFaq} />
  </div>
</article>

<RelatedLinks path={meta.path} />

<CtaBand location="printable_program_cta" heading="Print this Sunday's program" body="Type the names and hymns once. It's on every phone, and on paper for anyone who wants it." lead="trial" />
