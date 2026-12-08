// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MiniCalendar } from '@registry/solid/mini-calendar'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  return (
    <MiniCalendar onValueChange={(e) => log(`Picked ${e.value}`)} />
  )
}
