<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardGoals from '@registry/svelte/dashboard-goals.svelte'
  import { quarterGoals, gaugeZones } from '../items'


</script>

<DashboardGoals heading={'This quarter'} subheading={'Four goals, one score.'} goals={quarterGoals} score={78} zones={gaugeZones} />
