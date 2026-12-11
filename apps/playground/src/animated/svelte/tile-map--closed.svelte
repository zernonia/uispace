<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import TileMap from '@registry/svelte/tile-map.svelte'
  import { useLog } from '../../components/svelte/log'
  import { cafes } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-map scene-tiles">
  <TileMap markers={cafes} onselect={(e) => log(`Opened ${e.id}`)} />
</div>
