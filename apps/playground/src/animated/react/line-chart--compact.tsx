/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { LineChart } from '@registry/react/line-chart'
import { visitors, shuffle } from '../items'

export function Example() {
  const [data, setData] = useState(visitors)
  return (
    <div data-slot="stack">
      <LineChart data={data} format={{ notation: 'compact' }} />
      <div data-slot="controls"><button type="button" onClick={() => setData(shuffle(data))}>New data</button></div>
    </div>
  )
}
