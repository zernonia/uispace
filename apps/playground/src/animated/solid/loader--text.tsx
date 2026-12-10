// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Loader } from '@registry/solid/loader'
import { LOADER_CYCLE } from '../items'

export function Example() {
  const [variant, setVariant] = createSignal('text-shimmer')
  return (
    <div class="demo-scene scene-loaders scene-cycle">
      <span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
      <Loader variant={variant()} text={'Thinking it through'} />
    </div>
  )
}
