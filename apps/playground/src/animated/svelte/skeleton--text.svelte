<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Skeleton from '@registry/svelte/skeleton.svelte'

  let loading = $state(true)
</script>

<div data-slot="stack">
  <Skeleton loading={loading} lines={2} avatar={false}><div class="skeleton-demo"><span class="skeleton-demo-avatar">Z</span><div><b>zernonia</b><p>Shipped 20 more Pro scenes today.</p></div></div></Skeleton>
  <div data-slot="controls"><button type="button" onclick={() => (loading = !loading)}>Toggle loading</button></div>
</div>
