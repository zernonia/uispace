<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProgressRing from '@registry/svelte/progress-ring.svelte'

  let value = $state(7)
</script>

<ProgressRing value={value} max={10} />
