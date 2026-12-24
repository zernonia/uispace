// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { PillTabs } from '@registry/solid/pill-tabs'
import { useLog } from '../../components/solid/log'
import { tabs } from '../items'

export function Example() {
  const log = useLog()
  return (
    <PillTabs items={tabs} value={'settings'} onChange={(e) => log(`Showing ${e.item.label}`)} />
  )
}
