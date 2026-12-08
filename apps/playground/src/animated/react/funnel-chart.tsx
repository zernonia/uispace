/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { FunnelChart } from '@registry/react/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

export function Example() {
  const [data, setData] = useState(signupFunnel)
  return (
    <div data-slot="stack">
      <FunnelChart data={data} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleFunnel(data))}>New data</button></div>
    </div>
  )
}
