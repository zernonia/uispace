/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Editable } from '@registry/react/editable'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <Editable value={''} placeholder={'Name this board'} onValueChange={(e) => log(`Renamed to “${e.value}”`)} />
  )
}
