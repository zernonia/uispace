// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Sidebar } from '@registry/solid/sidebar'
import { useLog } from '../../components/solid/log'
import { appGroups, appSpaces, appUser } from '../items'

export function Example() {
  const log = useLog()
  const [page, setPage] = createSignal('Inbox')
  return (
    <Sidebar groups={appGroups} value={page()} workspaces={appSpaces} onValueChange={(e) => { setPage(e.value); log(`Opened ${e.value}`) }} onWorkspaceChange={(e) => log(`Moved to ${e.value}`)} onAction={(e) => log(`Chose ${e.value}`)} />
  )
}
