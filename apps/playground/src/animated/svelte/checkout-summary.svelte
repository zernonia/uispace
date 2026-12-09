<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CheckoutSummary from '@registry/svelte/checkout-summary.svelte'
  import { useLog } from '../../components/svelte/log'
  import { checkoutLines, deliveries } from '../items'

  const log = useLog()

</script>

<CheckoutSummary lines={checkoutLines} deliveries={deliveries} onplace={(e) => log(`Placed $${e.total} (${e.delivery})`)} />
