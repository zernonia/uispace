<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DevIncident from '@registry/svelte/dev-incident.svelte'
  import { useLog } from '../../components/svelte/log'
  import { incidentSteps, incidentLines, incidentResponders, incidentUpdates } from '../items'

  const log = useLog()

</script>

<DevIncident heading={'Incident'} subheading={'Investigating since 09:12.'} title={'Elevated API errors in eu-west'} steps={incidentSteps} current={1} lines={incidentLines} responders={incidentResponders} updates={incidentUpdates} onresolve={(e) => log(`Resolved: ${e.title}`)} />
