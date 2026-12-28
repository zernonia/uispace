// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { NumberScrubber } from '@registry/solid/number-scrubber'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [turn, setTurn] = createSignal(18)
  return (
    <NumberScrubber value={turn()} min={0} max={42} label={'Corners'} unit={'px'} onCommit={(e) => log(`${e.value}px`)}><div class="glow-box"><i></i></div></NumberScrubber>
  )
}
