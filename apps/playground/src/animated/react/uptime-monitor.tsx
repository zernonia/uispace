/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { UptimeMonitor } from '@registry/react/uptime-monitor'
import { useLog } from '../../components/react/log'
import { edgeRegions } from '../items'

export function Example() {
  const log = useLog()
  return (
    <UptimeMonitor heading={'Edge network status'} subheading={'Every location, its health and how fast it answers.'} regions={edgeRegions} onSelect={(e) => log(`Location: ${e.id}`)} />
  )
}
