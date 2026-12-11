/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DevIncident } from '@registry/react/dev-incident'
import { useLog } from '../../components/react/log'
import { incidentSteps, incidentLines, incidentResponders, incidentUpdates } from '../items'

export function Example() {
  const log = useLog()
  return (
    <DevIncident heading={'Incident'} subheading={'Investigating since 09:12.'} title={'Elevated API errors in eu-west'} steps={incidentSteps} current={1} lines={incidentLines} responders={incidentResponders} updates={incidentUpdates} onResolve={(e) => log(`Resolved: ${e.title}`)} />
  )
}
