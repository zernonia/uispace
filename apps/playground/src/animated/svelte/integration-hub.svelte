<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import IntegrationHub from '@registry/svelte/integration-hub.svelte'
  import { useLog } from '../../components/svelte/log'
  import { hubIntegrations, beamTo } from '../items'

  const log = useLog()

</script>

<IntegrationHub heading={'Connect your stack'} subheading={'Switch one on to see it flow.'} integrations={hubIntegrations} hub={'uispace'} outputs={beamTo} ontoggle={(e) => log(`${e.id}: ${e.on}`)} />
