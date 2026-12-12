<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import UptimeMonitor from '@registry/svelte/uptime-monitor.svelte'
  import { useLog } from '../../components/svelte/log'
  import { edgeRegions } from '../items'

  const log = useLog()

</script>

<UptimeMonitor heading={'Edge network status'} subheading={'Every location, its health and how fast it answers.'} regions={edgeRegions} onselect={(e) => log(`Location: ${e.id}`)} />
