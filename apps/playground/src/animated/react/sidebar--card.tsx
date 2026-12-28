/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Sidebar } from '@registry/react/sidebar'
import { useLog } from '../../components/react/log'
import { appGroups, appSpaces, appUser } from '../items'

export function Example() {
  const log = useLog()
  const [page, setPage] = useState('Inbox')
  return (
    <Sidebar groups={appGroups} value={page} workspaces={appSpaces} onValueChange={(e) => { setPage(e.value); log(`Opened ${e.value}`) }} onWorkspaceChange={(e) => log(`Moved to ${e.value}`)} onAction={(e) => log(`Chose ${e.value}`)} />
  )
}
