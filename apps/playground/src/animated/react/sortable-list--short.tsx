/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SortableList } from '@registry/react/sortable-list'
import { useLog } from '../../components/react/log'
import { tracksList } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SortableList items={tracksList.slice(0, 3)} onReorder={(e) => log(`Moved ${e.item.label} to ${e.to + 1}`)} />
  )
}
