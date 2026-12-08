<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardRevenue from '@registry/svelte/dashboard-revenue.svelte'
  import { useLog } from '../../components/svelte/log'
  import { revenueStreams, revenueRanges } from '../items'

  const log = useLog()

</script>

<DashboardRevenue heading={'Revenue'} series={revenueStreams} ranges={revenueRanges} onrangechange={(e) => log(`Showing ${e.id}`)} />
