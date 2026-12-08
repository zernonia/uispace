<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PricingCompare from '@registry/svelte/pricing-compare.svelte'
  import { comparePlans, compareRows } from '../items'


</script>

<PricingCompare title={'Compare plans'} plans={comparePlans} rows={compareRows} />
