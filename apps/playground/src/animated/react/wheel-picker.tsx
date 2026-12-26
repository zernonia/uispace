/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { WheelPicker } from '@registry/react/wheel-picker'
import { useLog } from '../../components/react/log'
import { wakeColumns } from '../items'

export function Example() {
  const log = useLog()
  const [time, setTime] = useState(['06', '45', 'AM'])
  return (
    <div className="demo-scene scene-wheel">
      <span className="scene-who"><b>Wake up</b><small>Weekdays, before the kettle</small></span>
      <div data-slot="stack">
        <WheelPicker columns={wakeColumns} value={time} label={'Wake-up time'} onValueChange={(e) => { setTime(e.value); log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setTime(time[0] === '09' ? ['06', '45', 'AM'] : ['09', '30', 'AM'])}>Sleep in</button></div>
      </div>
    </div>
  )
}
