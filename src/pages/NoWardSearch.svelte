<script>
  import PageHeader from '../lib/PageHeader.svelte';
  import CtaBand from '../lib/CtaBand.svelte';
  import RelatedLinks from '../lib/RelatedLinks.svelte';
  import Seo from '../lib/Seo.svelte';
  import { article, crumbsFor, organization, webPage, website } from '../lib/schema.js';

  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<Seo
  title={meta.title}
  description={meta.description}
  path={meta.path}
  ogType="article"
  schema={[organization, website, webPage(meta, { aboutApp: false }), article(meta), crumbsFor(meta)]}
/>

<PageHeader
  title="Why you can't search for a ward on Ward Program"
  intro="Some ward bulletin apps let anyone type in a ward name or city and open that ward's program. Ward Program never will. Your program opens only from your ward's link or QR code."
  crumb={meta.crumb}
  updated={meta.updated}
/>

<article class="article mx-auto box-content max-w-3xl px-4 py-12 md:px-8 md:py-16">
  <h2 class="mt-0!">Some people wish us harm</h2>
  <p>On Sunday, September 28, 2025, a man drove a truck into a meetinghouse in Grand Blanc Township, Michigan, while hundreds of people were there for church. He started shooting and set the building on fire. <a href="https://www.thechurchnews.com/members/2025/09/28/church-sunday-shooting-latter-day-saint-meetinghouse-grand-blanc-michigan/" rel="noopener">Four people died and others were hurt</a>. The FBI <a href="https://www.deseret.com/faith/2025/10/31/fbi-confirms-grand-blanc-shooter-motive/" rel="noopener">later said</a> the attack was believed to be motivated by "anti-religious beliefs" against Latter-day Saints.</p>
  <p>That attack had nothing to do with any app. But it's a reminder that some people want to hurt us. A ward program lists who is speaking and praying, ward activities, and often leaders' names and phone numbers. A public search hands that to anyone who looks, every week.</p>
  <p>Keeping programs out of public search has been the plan since Ward Program started.</p>

  <h2>The Church keeps ward directories private</h2>
  <p>The ward directory in Member Tools is only for members of your ward or stake, and each member chooses who can see their phone number and email. The <a href="https://www.churchofjesuschrist.org/study/manual/general-handbook/38-church-policies-and-guidelines?lang=eng&id=title_number148-p534#title_number148" rel="noopener">General Handbook (38.8.14)</a> asks leaders to respect those settings and to "ensure that information is used for approved Church purposes only."</p>
  <p>A bulletin app shouldn't undo that by putting the same names and numbers where anyone can find them.</p>

  <h2>How your program stays unlisted</h2>
  <ul>
    <li><strong>No ward search.</strong> There's no list of wards, no map, and no way to look one up.</li>
    <li><strong>Links are hard to guess.</strong> Each program's address is built from a long random ID.</li>
    <li><strong>Search engines are asked to skip it.</strong> Program pages tell Google and Bing not to list them.</li>
    <li><strong>Your ward shares it.</strong> Members scan the QR code in the chapel or open the link the ward sends them.</li>
  </ul>
  <p>There's no password. Anyone who has the link can open the program, the same way anyone in the foyer can pick up a paper one. So be careful what you put in it.</p>

  <h2>Ask before you add someone's phone number</h2>
  <p>Before you list anyone's phone number or email, ask them. Someone who hides their number in the ward directory may not want it on the program.</p>
  <ul>
    <li><strong>Leave out the private things.</strong> No home addresses, health updates, or anything you wouldn't print on a paper program.</li>
    <li><strong>Share it with your ward.</strong> Send the link by ward email or group message, not on public social media.</li>
  </ul>

  <h2>Visiting another ward?</h2>
  <p>Scan the QR code in the chapel, or ask a member for the link. For meeting times, use the Church's <a href="https://maps.churchofjesuschrist.org/" rel="noopener">meetinghouse locator</a>.</p>
  <p>Some other bulletin apps do have a public ward search. See <a href="/ward-bulletin-alternatives">which bulletin apps have one</a>.</p>
</article>

<RelatedLinks path={meta.path} />

<CtaBand location="no_ward_search_cta" heading="Share it with your ward, not a public directory" body="See what your members would see." />
