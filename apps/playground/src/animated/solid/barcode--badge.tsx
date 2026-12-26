// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Barcode } from '@registry/solid/barcode'

export function Example() {
  const [code, setCode] = createSignal('STAFF 2071')
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Kenji Mori</b><small>Workshop, building C</small></span>
      <Barcode value={code()} format={'code39'} />
    </div>
  )
}
