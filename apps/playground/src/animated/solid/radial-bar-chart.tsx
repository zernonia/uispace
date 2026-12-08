// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { RadialBarChart } from '@registry/solid/radial-bar-chart'
import { goals, shuffleGoals } from '../items'

export function Example() {
  const [data, setData] = createSignal(goals)
  return (
    <div data-slot="stack">
      <RadialBarChart data={data()} label={'On track'} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleGoals(data()))}>New data</button></div>
    </div>
  )
}
