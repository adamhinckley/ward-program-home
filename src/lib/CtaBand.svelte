<script>
  import OutlineButton from './OutlineButton.svelte';
  import { LINKS, PRICE } from '../content/site.js';

  /**
   * `lead` is the button that comes first: the demo on pages people open for an answer, the trial
   * where they're already deciding.
   * @type {{ location: string, heading?: string, body?: string, lead?: 'demo' | 'trial', demoText?: string }}
   */
  let {
    location,
    heading = 'Try it before you sign up',
    body = `Open the editor, type in a few names, and switch templates. You don't need an account.`,
    lead = 'demo',
    demoText = 'Try the editor'
  } = $props();

  const demo = $derived({ href: LINKS.editorDemo, text: demoText, cta: 'try_editor_demo' });
  const trial = { href: LINKS.signUp, text: `Start free for ${PRICE.trialDays} days`, cta: 'start_free_trial' };
  const buttons = $derived(lead === 'demo' ? [demo, trial] : [trial, demo]);
</script>

<section class="bg-navy px-4 py-16 md:px-8 md:py-20">
  <div class="mx-auto max-w-3xl text-center">
    <h2 class="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">{heading}</h2>
    <p class="mx-auto mb-8 max-w-xl text-lg text-nav-muted">{body}</p>
    <div class="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
      {#each buttons as button, i (button.cta)}
        <OutlineButton {...button} variant={i ? 'outline-white' : 'light'} size="lg" ctaLocation={location} />
      {/each}
    </div>
    <p class="mt-6 mb-0 text-center text-sm text-nav-muted">No credit card for {PRICE.trialDays} days. Then {PRICE.display} a {PRICE.period} for the whole ward.</p>
  </div>
</section>
