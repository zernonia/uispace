/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { FeaturesBento } from '@registry/react/features-bento'
import { bentoTiles } from '../items'

export function Example() {
  return (
    <FeaturesBento title={'Built for the details'} subtitle={'The parts of a UI kit you usually have to write yourself.'} items={bentoTiles} />
  )
}
