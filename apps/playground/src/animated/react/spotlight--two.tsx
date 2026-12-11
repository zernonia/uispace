/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Spotlight } from '@registry/react/spotlight'
import { features } from '../items'

export function Example() {
  return (
    <Spotlight items={features.slice(0, 2)} />
  )
}
