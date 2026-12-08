/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PieChart } from '@registry/react/pie-chart'
import { browsers, shuffle } from '../items'

export function Example() {
  const [data, setData] = useState(browsers)
  return (
    <div data-slot="stack">
      <PieChart data={data} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
    </div>
  )
}
