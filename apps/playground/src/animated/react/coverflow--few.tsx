/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Coverflow } from '@registry/react/coverflow'
import { useLog } from '../../components/react/log'
import { covers } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Coverflow items={covers.slice(0, 3)} onChange={(e) => log(`Now showing ${e.item.title}`)} />
  )
}
