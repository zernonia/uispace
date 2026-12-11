// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SortableList } from '@registry/solid/sortable-list'
import { useLog } from '../../components/solid/log'
import { tracksList } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SortableList items={tracksList.slice(0, 3)} onReorder={(e) => log(`Moved ${e.item.label} to ${e.to + 1}`)} />
  )
}
