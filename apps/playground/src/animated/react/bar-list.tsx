/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BarList } from '@registry/react/bar-list'
import { topPages } from '../items'

export function Example() {
  return (
    <BarList data={topPages} valueLabel={'views'} />
  )
}
