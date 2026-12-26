/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FilterBuilder } from '@registry/react/filter-builder'
import { useLog } from '../../components/react/log'
import { filterFields, filterStart, filterFlat } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FilterBuilder fields={filterFields} value={filterFlat} depth={1} onValueChange={(e) => log(`${e.count} rules, joined by ${e.value.join}`)} />
  )
}
