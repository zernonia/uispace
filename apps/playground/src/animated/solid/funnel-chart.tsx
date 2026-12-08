// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { FunnelChart } from '@registry/solid/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

export function Example() {
  const [data, setData] = createSignal(signupFunnel)
  return (
    <div data-slot="stack">
      <FunnelChart data={data()} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleFunnel(data()))}>New data</button></div>
    </div>
  )
}
