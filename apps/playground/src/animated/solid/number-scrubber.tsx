// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { NumberScrubber } from '@registry/solid/number-scrubber'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [turn, setTurn] = createSignal(-6)
  return (
    <NumberScrubber value={turn()} min={-45} max={45} label={'Straighten'} unit={'°'} ruler={true} onCommit={(e) => log(`${e.value}°`)}><div class="straighten" role="img" aria-label="A lighthouse coast, being straightened"><i></i></div></NumberScrubber>
  )
}
