/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FocusSession } from '@registry/react/focus-session'
import { useLog } from '../../components/react/log'
import { todos } from '../items'

export function Example() {
  const log = useLog()
  return (
    <FocusSession heading={'Deep work'} subheading={'One timer, one list.'} tasks={todos} minutes={25} onSession={(e) => log(`${e.sessions} sessions`)} />
  )
}
