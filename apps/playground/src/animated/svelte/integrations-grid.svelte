<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import IntegrationsGrid from '@registry/svelte/integrations-grid.svelte'
  import { useLog } from '../../components/svelte/log'
  import { integrations } from '../items'

  const log = useLog()

</script>

<IntegrationsGrid title={'Works with your stack'} subtitle={'Connect the tools your team already uses.'} items={integrations} onconnect={(e) => log(`${e.connected ? "Connected" : "Disconnected"} ${e.id}`)} />
