/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Barcode } from '@registry/react/barcode'

export function Example() {
  const [code, setCode] = useState('STAFF 2071')
  return (
    <div className="demo-scene scene-ring">
      <span className="scene-who"><b>Kenji Mori</b><small>Workshop, building C</small></span>
      <Barcode value={code} format={'code39'} />
    </div>
  )
}
