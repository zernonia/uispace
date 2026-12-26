<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import QuoteCalculator from '@registry/svelte/quote-calculator.svelte'
  import { useLog } from '../../components/svelte/log'
  import { movingDay } from '../items'

  const log = useLog()

</script>

<QuoteCalculator heading={'What will the move cost?'} subheading={'Three questions and you know. The price we show is the price you pay.'} fields={movingDay} base={120} baseLabel={'Two movers, one van'} currency={'EUR'} totalLabel={'Moving day, all in'} note={'Free to change until the day before.'} cta={'Book this move'} onchange={(e) => log(`€${e.total}`)} onsend={(e) => log(`Booked for €${e.total}`)} />
