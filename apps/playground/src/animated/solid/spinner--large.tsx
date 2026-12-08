// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Spinner } from '@registry/solid/spinner'

export function Example() {
  const [size, setSize] = createSignal('lg')
  return (
    <div class="demo-scene scene-deploy">
      <span class="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
      <Spinner size={size()} />
    </div>
  )
}
