/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { MiniCalendar } from '@registry/react/mini-calendar'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <MiniCalendar value={'2026-12-24'} onValueChange={(e) => log(`Picked ${e.value}`)} />
  )
}
