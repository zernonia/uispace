// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ScrollStack } from '@registry/solid/scroll-stack'
import { stackCards } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabindex="0">
      <ScrollStack items={stackCards} label={'A day in Kyoto'} />
    </div>
  )
}
