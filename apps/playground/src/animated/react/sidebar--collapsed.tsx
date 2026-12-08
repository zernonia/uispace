/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sidebar } from '@registry/react/sidebar'
import { useLog } from '../../components/react/log'
import { sidebarGroups } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Sidebar groups={sidebarGroups} value={'inbox'} collapsed={true} onValueChange={(e) => log(`Opened ${e.value}`)} />
  )
}
