<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PricingSingle from '@registry/svelte/pricing-single.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<PricingSingle plan={'Team'} text={'Everything in uiverse for the whole team: every block and template, and updates for as long as you stay.'} monthly={24} yearly={19} features={['All 240+ components', 'Every block and template', 'Private Figma kit', 'Priority support']} onchoose={(e) => log(`${e.seats} seats, ${e.yearly ? "yearly" : "monthly"}: $${e.total}/mo`)} />
