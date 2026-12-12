<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DeliveryTracker from '@registry/svelte/delivery-tracker.svelte'
  import { useLog } from '../../components/svelte/log'
  import { courierRoute, deliveryStops, deliveryOrder } from '../items'

  const log = useLog()

</script>

<DeliveryTracker heading={'Your order is on its way'} subheading={'Press play to follow the courier.'} route={courierRoute} stops={deliveryStops} order={deliveryOrder} ondelivered={(e) => log(`Delivered ${e.id}`)} />
