/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Sidebar } from '@registry/react/sidebar'
import { useLog } from '../../components/react/log'
import { sidebarGroups } from '../items'

export function Example() {
  const log = useLog()
  const [page, setPage] = useState('inbox')
  return (
    <Sidebar groups={sidebarGroups} value={page} collapsed={true} onValueChange={(e) => { setPage(e.value); log(`Opened ${e.value}`) }} />
  )
}
