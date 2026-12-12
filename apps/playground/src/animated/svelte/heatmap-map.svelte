<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeatmapMap from '@registry/svelte/heatmap-map.svelte'
  import { useLog } from '../../components/svelte/log'
  import { quakes, magnitude } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-map scene-tiles">
  <HeatmapMap points={quakes} label={'Earthquakes'} format={magnitude} globe={true} onselect={(e) => log(`Opened ${e.id}`)} />
</div>
