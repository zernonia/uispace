<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RouteMap from '@registry/svelte/route-map.svelte'
  import { useLog } from '../../components/svelte/log'
  import { deliveryRoutes, deliveryStops } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-map scene-tiles">
  <RouteMap routes={deliveryRoutes} stops={deliveryStops} playback={5} onselect={(e) => log(`Route ${e.id}`)} onarrive={(e) => log('Arrived')} />
</div>
