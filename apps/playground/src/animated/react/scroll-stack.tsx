/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ScrollStack } from '@registry/react/scroll-stack'
import { stackCards } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabIndex={0}>
      <ScrollStack items={stackCards} label={'A day in Kyoto'} />
    </div>
  )
}
