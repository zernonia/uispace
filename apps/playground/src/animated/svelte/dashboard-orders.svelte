<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardOrders from '@registry/svelte/dashboard-orders.svelte'
  import { useLog } from '../../components/svelte/log'
  import { orders } from '../items'

  const log = useLog()

</script>

<DashboardOrders orders={orders} onrefund={(e) => log(`Refunded #${e.id}`)} />
