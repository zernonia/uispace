<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardOverview from '@registry/svelte/dashboard-overview.svelte'
  import { useLog } from '../../components/svelte/log'
  import { overviewRanges } from '../items'

  const log = useLog()

</script>

<DashboardOverview heading={'Your numbers at a glance'} subheading={'Switch the range: every card and chart follows.'} ranges={overviewRanges} onrangechange={(e) => log(`Range: ${e.range}`)} />
