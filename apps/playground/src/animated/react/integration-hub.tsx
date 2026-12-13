/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { IntegrationHub } from '@registry/react/integration-hub'
import { useLog } from '../../components/react/log'
import { hubIntegrations, beamTo } from '../items'

export function Example() {
  const log = useLog()
  return (
    <IntegrationHub heading={'Connect your stack'} subheading={'Switch one on to see it flow.'} integrations={hubIntegrations} hub={'uispace'} outputs={beamTo} onToggle={(e) => log(`${e.id}: ${e.on}`)} />
  )
}
