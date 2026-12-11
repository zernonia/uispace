// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Timer } from '@registry/solid/timer'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <Timer duration={1500} onComplete={(e) => log(`${e.duration}s are up`)} />
  )
}
