/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DataList } from '@registry/react/data-list'
import { dataEntries } from '../items'

export function Example() {
  return (
    <DataList items={dataEntries} orientation={'vertical'} />
  )
}
