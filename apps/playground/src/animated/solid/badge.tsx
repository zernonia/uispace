// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Badge } from '@registry/solid/badge'
import { cycle, badgeVariants } from '../items'

export function Example() {
  const [variant, setVariant] = createSignal('solid')
  return (
    <div data-slot="stack">
      <Badge variant={variant()}><span>New</span></Badge>
      <div data-slot="controls"><button type="button" onClick={() => setVariant(cycle(badgeVariants, variant()))}>Next variant</button></div>
    </div>
  )
}
