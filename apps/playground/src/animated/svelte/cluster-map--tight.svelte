<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ClusterMap from '@registry/svelte/cluster-map.svelte'
  import { useLog } from '../../components/svelte/log'
  import { quakes, magnitude } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-map scene-tiles">
  <ClusterMap points={quakes} label={'Earthquakes'} format={magnitude} radius={30} onselect={(e) => log(`Opened ${e.id}`)} />
</div>
