// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ScheduleEditor } from '@registry/solid/schedule-editor'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [rule, setRule] = createSignal('0 9 * * 1-5')
  return (
    <div data-slot="stack">
      <ScheduleEditor value={rule()} label={'Send the report'} from={'2027-03-09T10:00'} onValueChange={(e) => { setRule(e.value); log(`${e.text}`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setRule('30 18 * * 5')}>Read “30 18 * * 5”</button></div>
    </div>
  )
}
