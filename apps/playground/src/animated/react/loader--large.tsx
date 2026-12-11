/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Loader } from '@registry/react/loader'
import { LOADER_CYCLE } from '../items'

export function Example() {
  const [variant, setVariant] = useState('bounce-dots')
  return (
    <div className="demo-scene scene-loaders scene-cycle">
      <span className="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
      <div data-slot="stack">
        <Loader variant={variant} size={'lg'} />
        <div data-slot="controls"><button type="button" onClick={() => setVariant(LOADER_CYCLE[(LOADER_CYCLE.indexOf(variant) + 1) % LOADER_CYCLE.length])}>Next style</button></div>
      </div>
    </div>
  )
}
