// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Barcode } from '@registry/solid/barcode'

export function Example() {
  const [code, setCode] = createSignal('400638133393')
  return (
    <div class="demo-scene scene-ring">
      <span class="scene-who"><b>Stabilo point 88</b><small>Fineliner, 0.4 mm</small></span>
      <Barcode value={code()} format={'ean13'} />
    </div>
  )
}
