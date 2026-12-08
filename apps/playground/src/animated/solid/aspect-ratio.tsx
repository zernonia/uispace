// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { AspectRatio } from '@registry/solid/aspect-ratio'

export function Example() {
  const [ratio, setRatio] = createSignal(16 / 9)
  return (
    <div data-slot="stack">
      <AspectRatio ratio={ratio()}><div class="ratio-demo">16 : 9</div></AspectRatio>
      <div data-slot="controls"><button type="button" onClick={() => setRatio(1)}>Square</button><button type="button" onClick={() => setRatio(16 / 9)}>Wide</button></div>
    </div>
  )
}
