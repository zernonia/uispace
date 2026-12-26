/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { WheelPicker } from '@registry/react/wheel-picker'
import { useLog } from '../../components/react/log'
import { wakeColumns, wakeColumns24 } from '../items'

export function Example() {
  const log = useLog()
  const [time, setTime] = useState(['22', '48'])
  return (
    <div className="demo-scene scene-wheel">
      <span className="scene-who"><b>Night train</b><small>Leave the platform at</small></span>
      <WheelPicker columns={wakeColumns24} value={time} label={'Departure'} onValueChange={(e) => { setTime(e.value); log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`) }} />
    </div>
  )
}
