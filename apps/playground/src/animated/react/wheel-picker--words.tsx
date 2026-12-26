/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { WheelPicker } from '@registry/react/wheel-picker'
import { useLog } from '../../components/react/log'
import { wakeColumns, tripColumns } from '../items'

export function Example() {
  const log = useLog()
  const [time, setTime] = useState(['saturday', 'dinner'])
  return (
    <div className="demo-scene scene-wheel">
      <span className="scene-who"><b>Book a table</b><small>We hold it for fifteen minutes</small></span>
      <WheelPicker columns={tripColumns} value={time} label={'Booking'} onValueChange={(e) => { setTime(e.value); log(`${e.value[0]}, ${e.value[1]}`) }} />
    </div>
  )
}
