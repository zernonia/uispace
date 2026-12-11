// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { FunnelChart } from '@registry/solid/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

export function Example() {
  const [data, setData] = createSignal(signupFunnel.slice(0, 3))
  return (
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Sign-up funnel</small><b>3.0%</b></span><em class="scene-delta">↑ 0.4 pts</em><span class="scene-range">Visit to paid</span></div>
      <div data-slot="stack">
        <FunnelChart data={data()} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleFunnel(data()))}>New data</button></div>
      </div>
    </div>
  )
}
