// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { WheelPicker } from '@registry/solid/wheel-picker'
import { useLog } from '../../components/solid/log'
import { wakeColumns, tripColumns } from '../items'

export function Example() {
  const log = useLog()
  const [time, setTime] = createSignal(['saturday', 'dinner'])
  return (
    <div class="demo-scene scene-wheel">
      <span class="scene-who"><b>Book a table</b><small>We hold it for fifteen minutes</small></span>
      <WheelPicker columns={tripColumns} value={time()} label={'Booking'} onValueChange={(e) => { setTime(e.value); log(`${e.value[0]}, ${e.value[1]}`) }} />
    </div>
  )
}
