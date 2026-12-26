/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Barcode } from '@registry/react/barcode'

export function Example() {
  const [code, setCode] = useState('400638133393')
  return (
    <div className="demo-scene scene-ring">
      <span className="scene-who"><b>Stabilo point 88</b><small>Fineliner, 0.4 mm</small></span>
      <Barcode value={code} format={'ean13'} />
    </div>
  )
}
