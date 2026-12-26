<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DynamicIsland from '@registry/svelte/dynamic-island.svelte'
  import { useLog } from '../../components/svelte/log'
  import { islandCall, islandTimer, islandSong } from '../items'

  const log = useLog()
  let now = $state(islandSong)
</script>

<div class="demo-scene scene-island">
  <div data-slot="stack">
    <DynamicIsland activity={now} onaction={(e) => { now = null; log(`${e.activity}: ${e.id}`) }} onexpandedchange={(e) => log(`${e.expanded ? "Opened" : "Folded"}`)} />
    <div data-slot="controls"><button type="button" onclick={() => (now = islandCall)}>Call</button><button type="button" onclick={() => (now = islandTimer)}>Timer</button><button type="button" onclick={() => (now = islandSong)}>Song</button><button type="button" onclick={() => (now = null)}>Clear</button></div>
  </div>
</div>
