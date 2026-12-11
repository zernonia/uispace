/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { KanbanBoard } from '@registry/react/kanban-board'
import { useLog } from '../../components/react/log'
import { kanbanColumns, boardPeople } from '../items'

export function Example() {
  const log = useLog()
  return (
    <KanbanBoard heading={'Sprint 14'} subheading={'Drag cards between columns.'} columns={kanbanColumns} people={boardPeople} onMove={(e) => log(`${e.card}: ${e.from} → ${e.to}`)} />
  )
}
