/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { IntegrationsGrid } from '@registry/react/integrations-grid'
import { useLog } from '../../components/react/log'
import { integrations } from '../items'

export function Example() {
  const log = useLog()
  return (
    <IntegrationsGrid title={'Works with your stack'} subtitle={'Connect the tools your team already uses.'} items={integrations} onConnect={(e) => log(`${e.connected ? "Connected" : "Disconnected"} ${e.id}`)} />
  )
}
