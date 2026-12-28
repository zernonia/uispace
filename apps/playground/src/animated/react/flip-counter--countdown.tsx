/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { FlipCounter } from '@registry/react/flip-counter'
import { newYear } from '../items'

export function Example() {
  const [raised, setRaised] = useState(18460)
  return (
    <div className="demo-scene scene-flips">
      <span className="scene-who"><b>Until the new year</b><small>By this device’s clock</small></span>
      <FlipCounter label={'Until the new year'} to={newYear} />
    </div>
  )
}
