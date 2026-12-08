<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardTraffic from '@registry/svelte/dashboard-traffic.svelte'
  import { deviceSeries, weekDays, trafficLists } from '../items'


</script>

<DashboardTraffic heading={'Visitors'} subtitle={'last 7 days'} series={deviceSeries} days={weekDays} lists={trafficLists} />
