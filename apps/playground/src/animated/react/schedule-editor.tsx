/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ScheduleEditor } from '@registry/react/schedule-editor'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [rule, setRule] = useState('0 9 * * 1-5')
  return (
    <div data-slot="stack">
      <ScheduleEditor value={rule} label={'Send the report'} from={'2027-03-09T10:00'} onValueChange={(e) => { setRule(e.value); log(`${e.text}`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setRule('30 18 * * 5')}>Read “30 18 * * 5”</button></div>
    </div>
  )
}
