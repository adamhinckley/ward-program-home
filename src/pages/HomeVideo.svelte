<script>
  import HomeProposed from './HomeProposed.svelte';
  /** @type {{ meta: import('./meta.js').PageMeta }} */
  let { meta } = $props();
</script>

<HomeProposed {meta} video />
