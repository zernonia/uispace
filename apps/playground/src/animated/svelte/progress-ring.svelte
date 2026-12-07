<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProgressRing from '@registry/svelte/progress-ring.svelte'

  let value = $state(42)
</script>

<div data-slot="stack">
  <ProgressRing value={value} />
  <div data-slot="controls"><button type="button" onclick={() => (value = Math.round(Math.random() * 100))}>Shuffle</button></div>
</div>
