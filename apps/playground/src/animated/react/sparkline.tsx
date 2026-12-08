/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sparkline } from '@registry/react/sparkline'
import { sparkSets } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-kpi">
      <span className="scene-who"><small>Signups this week</small><b className="scene-big">1,284</b><em className="scene-delta">↑ 18%</em></span>
      <Sparkline data={sparkSets[0]} label={'Signups this week'} />
    </div>
  )
}
