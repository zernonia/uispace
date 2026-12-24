/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sparkline } from '@registry/react/sparkline'
import { sparkSets } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-kpi">
      <span className="scene-who"><small>Response time</small><b className="scene-big">200 ms</b><em className="scene-delta" data-flat="">Steady</em></span>
      <Sparkline data={sparkSets[2]} label={'Response time'} tone={'neutral'} />
    </div>
  )
}
