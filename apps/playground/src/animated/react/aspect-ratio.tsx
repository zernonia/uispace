/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { AspectRatio } from '@registry/react/aspect-ratio'

export function Example() {
  const [ratio, setRatio] = useState(16 / 9)
  return (
    <div data-slot="stack">
      <AspectRatio ratio={ratio}><div className="ratio-demo">16 : 9</div></AspectRatio>
      <div data-slot="controls"><button type="button" onClick={() => setRatio(1)}>Square</button><button type="button" onClick={() => setRatio(16 / 9)}>Wide</button></div>
    </div>
  )
}
