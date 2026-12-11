// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { AspectRatio } from '@registry/solid/aspect-ratio'

export function Example() {
  const [ratio, setRatio] = createSignal(3 / 4)
  return (
    <AspectRatio ratio={ratio()}><div class="ratio-demo"></div></AspectRatio>
  )
}
