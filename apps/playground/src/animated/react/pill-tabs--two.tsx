/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PillTabs } from '@registry/react/pill-tabs'
import { useLog } from '../../components/react/log'
import { tabs } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PillTabs items={tabs.slice(0, 2)} onChange={(e) => log(`Showing ${e.item.label}`)} />
  )
}
