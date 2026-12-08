// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BarList } from '@registry/solid/bar-list'
import { topPages } from '../items'

export function Example() {
  return (
    <BarList data={topPages} valueLabel={'views'} />
  )
}
