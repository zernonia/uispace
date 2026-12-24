// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ProgressRing } from '@registry/solid/progress-ring'

export function Example() {
  const [value, setValue] = createSignal(7)
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Reading goal</b><small>12 books this year</small></span>
      <ProgressRing value={value()} max={10} />
    </div>
  )
}
