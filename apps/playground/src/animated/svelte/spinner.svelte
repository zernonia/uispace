<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Spinner from '@registry/svelte/spinner.svelte'

  let size = $state('md')
</script>

<div class="demo-scene scene-deploy">
  <span class="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
  <div data-slot="stack">
    <Spinner size={size} />
    <div data-slot="controls"><button type="button" onclick={() => (size = size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm')}>Size</button></div>
  </div>
</div>
