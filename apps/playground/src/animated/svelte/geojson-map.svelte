<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GeojsonMap from '@registry/svelte/geojson-map.svelte'
  import { useLog } from '../../components/svelte/log'
  import { deliveryZones, zoneKinds } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-map scene-tiles">
  <GeojsonMap data={deliveryZones} kinds={zoneKinds} onselect={(e) => log(`Opened ${e.id}`)} />
</div>
