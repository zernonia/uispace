// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sparkline } from '@registry/solid/sparkline'
import { sparkSets } from '../items'

export function Example() {
  return (
    <div class="demo-scene scene-kpi">
      <span class="scene-who"><small>Signups this week</small><b class="scene-big">1,284</b><em class="scene-delta">↑ 18%</em></span>
      <Sparkline data={sparkSets[2]} label={'Response time'} tone={'neutral'} />
    </div>
  )
}
