<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PricingToggle from '@registry/svelte/pricing-toggle.svelte'
  import { useLog } from '../../components/svelte/log'
  import { plans } from '../items'

  const log = useLog()

</script>

<PricingToggle title={'Simple pricing'} subtitle={'Start free. Upgrade when your team grows.'} plans={plans} yearly={true} currency={'EUR'} onselect={(e) => log(`Chose ${e.plan}, ${e.yearly ? "yearly" : "monthly"}`)} />
