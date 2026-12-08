// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Editable } from '@registry/solid/editable'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <Editable value={''} placeholder={'Name this board'} onValueChange={(e) => log(`Renamed to “${e.value}”`)} />
  )
}
