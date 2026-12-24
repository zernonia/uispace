/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sparkline } from '@registry/react/sparkline'
import { sparkSets } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-kpi">
      <span className="scene-who"><small>Open rate</small><b className="scene-big">24%</b><em className="scene-delta" data-down="">↓ 40%</em></span>
      <Sparkline data={sparkSets[1]} label={'Open rate'} />
    </div>
  )
}
