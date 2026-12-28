<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Masonry from '@registry/svelte/masonry.svelte'
  import { tripWall, shuffled, wallOf } from '../items'

  let wall = $state(tripWall)
</script>

<div data-slot="stack">
  <Masonry items={wall} columnWidth={150} maxColumns={4} gap={14} label={'Ten days, saved'} />
  <div data-slot="controls"><button type="button" onclick={() => (wall = shuffled(wall))}>Shuffle</button><button type="button" onclick={() => (wall = wallOf('photos'))}>Photos</button><button type="button" onclick={() => (wall = wallOf('notes'))}>Notes</button><button type="button" onclick={() => (wall = tripWall)}>Everything</button></div>
</div>
