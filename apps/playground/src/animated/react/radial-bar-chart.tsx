/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { RadialBarChart } from '@registry/react/radial-bar-chart'
import { goals, shuffleGoals } from '../items'

export function Example() {
  const [data, setData] = useState(goals)
  return (
    <div data-slot="stack">
      <RadialBarChart data={data} label={'On track'} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffleGoals(data))}>New data</button></div>
    </div>
  )
}
