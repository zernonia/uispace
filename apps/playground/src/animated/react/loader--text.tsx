/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Loader } from '@registry/react/loader'
import { LOADER_CYCLE } from '../items'

export function Example() {
  const [variant, setVariant] = useState('text-shimmer')
  return (
    <div className="demo-scene scene-loaders scene-cycle">
      <span className="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
      <Loader variant={variant} text={'Thinking it through'} />
    </div>
  )
}
