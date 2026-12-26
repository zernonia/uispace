// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FilterBuilder } from '@registry/solid/filter-builder'
import { useLog } from '../../components/solid/log'
import { filterFields, filterStart } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FilterBuilder fields={filterFields} depth={1} onValueChange={(e) => log(`${e.count} rules, joined by ${e.value.join}`)} />
  )
}
