<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BudgetPlanner from '@registry/svelte/budget-planner.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<BudgetPlanner heading={'Plan your month'} subheading={'Slide the splits; the money follows.'} income={5400} onchange={(e) => log(`Needs ${e.needs}, wants ${e.wants}, savings ${e.savings}`)} />
