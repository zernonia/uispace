/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { AspectRatio } from '@registry/react/aspect-ratio'

export function Example() {
  const [ratio, setRatio] = useState(3 / 4)
  return (
    <AspectRatio ratio={ratio}><div className="ratio-demo"></div></AspectRatio>
  )
}
