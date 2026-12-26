// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ScheduleEditor } from '@registry/solid/schedule-editor'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [rule, setRule] = createSignal('0 8 31 * *')
  return (
    <ScheduleEditor value={rule()} label={'Send the report'} from={'2027-03-09T10:00'} onValueChange={(e) => { setRule(e.value); log(`${e.text}`) }} />
  )
}
