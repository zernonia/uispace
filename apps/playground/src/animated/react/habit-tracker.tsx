/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { HabitTracker } from '@registry/react/habit-tracker'
import { useLog } from '../../components/react/log'
import { habits } from '../items'

export function Example() {
  const log = useLog()
  return (
    <HabitTracker heading={'This week'} subheading={'Small things, every day.'} habits={habits} onToggle={(e) => log(`${e.id} day ${e.day}: ${e.done}`)} />
  )
}
