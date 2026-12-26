// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { WheelPicker } from '@registry/solid/wheel-picker'
import { useLog } from '../../components/solid/log'
import { wakeColumns, wakeColumns24 } from '../items'

export function Example() {
  const log = useLog()
  const [time, setTime] = createSignal(['22', '48'])
  return (
    <div class="demo-scene scene-wheel">
      <span class="scene-who"><b>Night train</b><small>Leave the platform at</small></span>
      <WheelPicker columns={wakeColumns24} value={time()} label={'Departure'} onValueChange={(e) => { setTime(e.value); log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`) }} />
    </div>
  )
}
