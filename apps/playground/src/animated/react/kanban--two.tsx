/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Kanban } from '@registry/react/kanban'
import { useLog } from '../../components/react/log'
import { kanbanColumns } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Kanban columns={kanbanColumns.slice(0, 2)} onMove={(e) => log(`${e.card.title} → ${e.to}`)} />
  )
}
