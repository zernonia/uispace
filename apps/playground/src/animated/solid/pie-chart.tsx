// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PieChart } from '@registry/solid/pie-chart'
import { browsers, shuffle } from '../items'

export function Example() {
  const [data, setData] = createSignal(browsers)
  return (
    <div data-slot="stack">
      <PieChart data={data()} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data()))}>New data</button></div>
    </div>
  )
}
