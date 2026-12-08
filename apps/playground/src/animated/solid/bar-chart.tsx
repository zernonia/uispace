// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { BarChart } from '@registry/solid/bar-chart'
import { monthly, shuffle } from '../items'

export function Example() {
  const [data, setData] = createSignal(monthly)
  return (
    <div data-slot="stack">
      <BarChart data={data()} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data()))}>New data</button></div>
    </div>
  )
}
