<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PricingDial from '@registry/svelte/pricing-dial.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<PricingDial heading={'Pay for the seats you use'} subheading={'Turn the dial.'} perSeat={12} onchange={(e) => log(`${e.seats} seats, ${e.total}`)} />
