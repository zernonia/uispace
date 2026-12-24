<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Skeleton from '@registry/svelte/skeleton.svelte'

  let loading = $state(true)
</script>

<div class="demo-scene scene-steps">
  <div data-slot="stack">
    <Skeleton loading={loading} lines={5} avatar={false}><div class="skeleton-demo"><span class="skeleton-demo-avatar" data-who="maya"></span><div><b>Maya Chen</b><p>Back from Kyoto with 900 photos and one very full suitcase.</p></div></div></Skeleton>
    <div data-slot="controls"><button type="button" onclick={() => (loading = !loading)}>Toggle loading</button></div>
  </div>
</div>
