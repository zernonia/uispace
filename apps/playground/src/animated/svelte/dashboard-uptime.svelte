<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DashboardUptime from '@registry/svelte/dashboard-uptime.svelte'
  import { services, latency } from '../items'


</script>

<DashboardUptime heading={'Status'} subheading={'Every service, the last ninety days.'} services={services} latency={latency} />
