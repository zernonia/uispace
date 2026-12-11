// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ProgressRing } from '@registry/solid/progress-ring'

export function Example() {
  const [value, setValue] = createSignal(7)
  return (
    <ProgressRing value={value()} max={10} />
  )
}
