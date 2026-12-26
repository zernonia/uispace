/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ScheduleEditor } from '@registry/react/schedule-editor'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [rule, setRule] = useState('0 8 31 * *')
  return (
    <ScheduleEditor value={rule} label={'Send the report'} from={'2027-03-09T10:00'} onValueChange={(e) => { setRule(e.value); log(`${e.text}`) }} />
  )
}
