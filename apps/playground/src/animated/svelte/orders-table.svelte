<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import OrdersTable from '@registry/svelte/orders-table.svelte'
  import { orderRows } from '../items'


</script>

<OrdersTable heading={'Orders'} subheading={'Search, filter, sort.'} orders={orderRows} />
