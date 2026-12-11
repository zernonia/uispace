<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import OrderSummary from '@registry/svelte/order-summary.svelte'
  import { useLog } from '../../components/svelte/log'
  import { cart } from '../items'

  const log = useLog()

</script>

<OrderSummary lines={cart} currency={'EUR'} freeOver={200} shipping={9} oncheckout={(e) => log(`Checkout: ${e.total}`)} />
