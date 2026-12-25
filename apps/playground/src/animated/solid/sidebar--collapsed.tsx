// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Sidebar } from '@registry/solid/sidebar'
import { useLog } from '../../components/solid/log'
import { sidebarGroups } from '../items'

export function Example() {
  const log = useLog()
  const [page, setPage] = createSignal('inbox')
  return (
    <Sidebar groups={sidebarGroups} value={page()} collapsed={true} onValueChange={(e) => { setPage(e.value); log(`Opened ${e.value}`) }} />
  )
}
