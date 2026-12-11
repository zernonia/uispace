<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GridLayout from '@registry/svelte/grid-layout.svelte'
  import { gridTiles } from '../items'


</script>

<div class="demo-scene scene-canvas">
  <GridLayout items={gridTiles} cols={6} rowHeight={76} />
</div>
