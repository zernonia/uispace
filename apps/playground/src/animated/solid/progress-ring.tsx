// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ProgressRing } from '@registry/solid/progress-ring'

export function Example() {
  const [value, setValue] = createSignal(42)
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Reading goal</b><small>12 books this year</small></span>
      <div data-slot="stack">
        <ProgressRing value={value()} />
        <div data-slot="controls"><button type="button" onClick={() => setValue(Math.round(Math.random() * 100))}>Shuffle</button></div>
      </div>
    </div>
  )
}
