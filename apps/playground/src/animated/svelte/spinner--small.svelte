<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Spinner from '@registry/svelte/spinner.svelte'

  let size = $state('sm')
</script>

<div class="demo-scene scene-deploy">
  <span class="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
  <Spinner size={size} />
</div>
