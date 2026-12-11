<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import OrderSummary from '@registry/svelte/order-summary.svelte'
  import { useLog } from '../../components/svelte/log'
  import { cart } from '../items'

  const log = useLog()

</script>

<OrderSummary lines={cart} codes={{ SPRING: 0.1 }} oncheckout={(e) => log(`Checkout: ${e.total}`)} />
