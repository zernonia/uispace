// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Badge } from '@registry/solid/badge'
import { cycle, badgeVariants } from '../items'

export function Example() {
  const [variant, setVariant] = createSignal('warning')
  return (
    <div class="demo-scene scene-badge">
      <div class="scene-head"><b>v2.4 · Twenty new blocks</b><small>Released today by Ava Lim</small></div>
      <Badge variant={variant()}><span>Due soon</span></Badge>
      <p class="scene-text">Pricing sliders, cookie notices and sign-up steps, all in six frameworks.</p>
    </div>
  )
}
