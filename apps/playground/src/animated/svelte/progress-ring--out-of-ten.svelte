<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ProgressRing from '@registry/svelte/progress-ring.svelte'

  let value = $state(7)
</script>

<div class="demo-scene scene-ring">
  <span class="scene-who"><b>Reading goal</b><small>12 books this year</small></span>
  <ProgressRing value={value} max={10} />
</div>
