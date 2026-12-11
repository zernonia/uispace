/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { FunnelChart } from '@registry/react/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

export function Example() {
  const [data, setData] = useState(signupFunnel.slice(0, 3))
  return (
    <div className="demo-scene scene-chart">
      <div className="scene-chart-head"><span><small>Sign-up funnel</small><b>3.0%</b></span><em className="scene-delta">↑ 0.4 pts</em><span className="scene-range">Visit to paid</span></div>
      <div data-slot="stack">
        <FunnelChart data={data} />
        <div data-slot="controls"><button type="button" onClick={() => setData(shuffleFunnel(data))}>New data</button></div>
      </div>
    </div>
  )
}
