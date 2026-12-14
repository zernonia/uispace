/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Kanban } from '@registry/react/kanban'
import { useLog } from '../../components/react/log'
import { kanbanColumns } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Kanban columns={kanbanColumns} onMove={(e) => log(`${e.card.title} → ${e.to}`)} renderCard={(item) => (<><span data-slot="kanban-card-title">{item.title}</span><span className="kanban-own-meta"><i>{item.tag}</i>#{item.id}</span></>)} renderHeader={(item) => (<><b className="kanban-own-head">{item.title}</b><span data-slot="kanban-count">{item.cards.length}</span></>)} />
  )
}
